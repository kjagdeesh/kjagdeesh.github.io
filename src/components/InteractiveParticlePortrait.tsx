"use client";

import { useEffect, useRef, useState } from "react";

interface InteractiveParticlePortraitProps {
  imageSrc?: string;
  className?: string;
}

export default function InteractiveParticlePortrait({
  imageSrc = "/jagdeesh-portrait.jpg",
  className = "",
}: InteractiveParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      homeX: number;
      homeY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      brightness: number;
      baseAlpha: number;
      size: number;
    }> = [];

    const mouse = {
      x: -3000,
      y: -3000,
      targetX: -3000,
      targetY: -3000,
      radius: 110,
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    const initParticles = () => {
      const rect = container.getBoundingClientRect();
      const width = (canvas.width = Math.floor(rect.width));
      const height = (canvas.height = Math.floor(rect.height));

      if (width === 0 || height === 0 || !img.complete || img.naturalWidth === 0) return;

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offscreen.width = width;
      offscreen.height = height;

      // Fit image cover
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = width / height;
      let drawW: number, drawH: number, offsetX: number, offsetY: number;

      if (imgAspect > canvasAspect) {
        drawH = height;
        drawW = height * imgAspect;
        offsetX = (width - drawW) / 2;
        offsetY = 0;
      } else {
        drawW = width;
        drawH = width / imgAspect;
        offsetX = 0;
        offsetY = 0; // Align to top for face focus
      }

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imgData = offCtx.getImageData(0, 0, width, height).data;

      // Density step based on viewport width
      const step = width < 400 ? 5 : 4;
      particles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const a = imgData[idx + 3];

          const brightness = (r * 0.299 + g * 0.587 + b * 0.114);

          // Render only significant pixels
          if (a > 30 && brightness > 15) {
            const normalizedBrightness = brightness / 255;
            const size = Math.max(0.8, normalizedBrightness * (step * 0.45));

            particles.push({
              homeX: x,
              homeY: y,
              x: x + (Math.random() - 0.5) * 20,
              y: y + (Math.random() - 0.5) * 20,
              vx: 0,
              vy: 0,
              brightness: normalizedBrightness,
              baseAlpha: 0.25 + normalizedBrightness * 0.75,
              size,
            });
          }
        }
      }
    };

    img.onload = () => {
      setImageLoaded(true);
      initParticles();
    };

    if (img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
      initParticles();
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -3000;
      mouse.targetY = -3000;
    };

    const handleResize = () => {
      initParticles();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const spring = 0.085;
    const friction = 0.85;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Check current theme
      const isDark = document.documentElement.classList.contains("dark");

      // Smooth cursor
      mouse.x += (mouse.targetX - mouse.x) * 0.2;
      mouse.y += (mouse.targetY - mouse.y) * 0.2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Magnetic repulsion from mouse
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 14;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        // Return force towards origin
        const homeDx = p.homeX - p.x;
        const homeDy = p.homeY - p.y;
        p.vx += homeDx * spring;
        p.vy += homeDy * spring;

        p.vx *= friction;
        p.vy *= friction;

        p.x += p.vx;
        p.y += p.vy;

        // Color palette adapted to theme
        if (isDark) {
          // Dark theme: Luminous cyan highlights, slate midtones
          if (p.brightness > 0.7) {
            ctx.fillStyle = `rgba(240, 249, 255, ${p.baseAlpha})`;
          } else if (p.brightness > 0.4) {
            ctx.fillStyle = `rgba(56, 189, 248, ${p.baseAlpha * 0.85})`;
          } else {
            ctx.fillStyle = `rgba(148, 163, 184, ${p.baseAlpha * 0.6})`;
          }
        } else {
          // Light theme: Deep ink/navy/slate dots on clean light background
          if (p.brightness > 0.6) {
            ctx.fillStyle = `rgba(15, 23, 42, ${p.baseAlpha * 0.95})`; // Deep Slate
          } else if (p.brightness > 0.3) {
            ctx.fillStyle = `rgba(30, 41, 59, ${p.baseAlpha * 0.8})`; // Charcoal
          } else {
            ctx.fillStyle = `rgba(100, 116, 139, ${p.baseAlpha * 0.65})`; // Muted Gray
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[560px] rounded-3xl overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair transition-opacity duration-500"
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />

      {/* Fallback real image while particles initialize */}
      {!imageLoaded && (
        <img
          src={imageSrc}
          alt="Jagdeesh Kammari"
          className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-125"
        />
      )}

      {/* Interactive HUD Chip */}
      <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-lg flex items-center gap-2 text-[10px] font-mono text-slate-700 dark:text-zinc-300 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
        <span>Particle Mesh &bull; Hover Me</span>
      </div>
    </div>
  );
}
