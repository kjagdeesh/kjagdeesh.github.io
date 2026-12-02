"use client";

import { useEffect, useRef, useState } from "react";

interface InteractiveParticleImageProps {
  imageSrc?: string;
  onLoaded?: () => void;
}

export default function InteractiveParticleImage({
  imageSrc = "/jagdeesh-portrait.jpg",
  onLoaded,
}: InteractiveParticleImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      originX: number;
      originY: number;
      currentX: number;
      currentY: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
    }> = [];

    // Track mouse with damping
    const mouse = {
      x: -2000,
      y: -2000,
      targetX: -2000,
      targetY: -2000,
      radius: 120, // Interaction radius
      isActive: false,
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      buildParticles();
      setIsReady(true);
      if (onLoaded) onLoaded();
    };

    const buildParticles = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const width = (canvas.width = rect.width);
      const height = (canvas.height = rect.height);

      // Create an offscreen canvas to scale and sample image pixels
      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      // Fit image cover / contain into canvas
      const imgAspect = img.width / img.height;
      const canvasAspect = width / height;
      let drawW, drawH, offsetX, offsetY;

      if (imgAspect > canvasAspect) {
        drawH = height;
        drawW = height * imgAspect;
        offsetX = (width - drawW) / 2;
        offsetY = 0;
      } else {
        drawW = width;
        drawH = width / imgAspect;
        offsetX = 0;
        offsetY = (height - drawH) / 2;
      }

      offscreen.width = width;
      offscreen.height = height;
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, width, height);
      const data = imageData.data;

      // Step / density of dots (6px grid for high-definition interactive particle screen)
      const step = width < 768 ? 6 : 5;
      particles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];
          const a = data[index + 3];

          // Brightness threshold
          const brightness = (r + g + b) / 3;

          // Only keep visible pixels
          if (a > 30 && brightness > 12) {
            // High-contrast monochromatic styling like Inacio Nakiti's portrait
            // Bright highlights get cyan/white glow, midtones get silver/slate
            let finalColor: string;
            if (brightness > 180) {
              finalColor = `rgba(240, 249, 255, ${Math.min(1, brightness / 255)})`; // White highlight
            } else if (brightness > 90) {
              finalColor = `rgba(186, 230, 253, ${brightness / 255 * 0.9})`; // Sky highlight
            } else {
              finalColor = `rgba(100, 116, 139, ${brightness / 255 * 0.75})`; // Slate midtone
            }

            const size = Math.max(1, (brightness / 255) * (step * 0.42));

            particles.push({
              originX: x,
              originY: y,
              currentX: x + (Math.random() - 0.5) * 50,
              currentY: y + (Math.random() - 0.5) * 50,
              vx: 0,
              vy: 0,
              color: finalColor,
              size,
            });
          }
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isActive = true;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -2000;
      mouse.targetY = -2000;
      mouse.isActive = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      buildParticles();
    };

    window.addEventListener("resize", handleResize);

    // Physics render loop
    const spring = 0.08;
    const friction = 0.86;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse position
      mouse.x += (mouse.targetX - mouse.x) * 0.2;
      mouse.y += (mouse.targetY - mouse.y) * 0.2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Distance from cursor
        const dx = mouse.x - p.currentX;
        const dy = mouse.y - p.currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Magnetic repulsion force when mouse approaches
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 16;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        // Return force towards original home position
        const returnDx = p.originX - p.currentX;
        const returnDy = p.originY - p.currentY;
        p.vx += returnDx * spring;
        p.vy += returnDy * spring;

        // Apply friction
        p.vx *= friction;
        p.vy *= friction;

        // Move
        p.currentX += p.vx;
        p.currentY += p.vy;

        // Draw particle dot
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.currentX, p.currentY, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [imageSrc, onLoaded]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[550px] lg:min-h-[750px] flex items-center justify-center overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block cursor-crosshair"
      />

      {/* Atmospheric vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 [radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black pointer-events-none" />

      {/* Minimal technical cursor indicator */}
      <div className="absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-zinc-400 uppercase pointer-events-none flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        Interactive Particle Mesh &bull; Move Cursor
      </div>
    </div>
  );
}
