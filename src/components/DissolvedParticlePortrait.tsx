"use client";

import { useEffect, useRef, useState } from "react";

interface DissolvedParticlePortraitProps {
  imageSrc?: string;
}

export default function DissolvedParticlePortrait({
  imageSrc = "/jagdeesh-portrait.jpg",
}: DissolvedParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animId: number;
    let particles: Array<{
      homeX: number;
      homeY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      driftAngle: number;
      driftSpeed: number;
      driftRadius: number;
      brightness: number;
      baseAlpha: number;
      size: number;
      colorDark: string;
      colorLight: string;
    }> = [];

    const mouse = {
      x: -5000,
      y: -5000,
      targetX: -5000,
      targetY: -5000,
      radius: 140,
      isOver: false,
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    const initParticleGrid = () => {
      const rect = container.getBoundingClientRect();
      const w = (canvas.width = Math.floor(rect.width));
      const h = (canvas.height = Math.floor(rect.height));

      if (w === 0 || h === 0 || !img.complete || img.naturalWidth === 0) return;

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offscreen.width = w;
      offscreen.height = h;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let drawW: number, drawH: number, offsetX: number, offsetY: number;

      if (imgAspect > canvasAspect) {
        drawH = h;
        drawW = h * imgAspect;
        offsetX = (w - drawW) / 2;
        offsetY = 0;
      } else {
        drawW = w;
        drawH = w / imgAspect;
        offsetX = 0;
        offsetY = 0;
      }

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imgData = offCtx.getImageData(0, 0, w, h).data;

      // Ultra-dense particle mesh: 2.5px step = 20,000+ particles
      const step = w < 480 ? 3 : 2.5;
      particles = [];

      const centerX = w / 2;
      const centerY = h * 0.44;
      const maxRadiusX = w * 0.46;
      const maxRadiusY = h * 0.48;

      for (let y = 0; y < h; y += step) {
        const dy = (y - centerY) / maxRadiusY;

        for (let x = 0; x < w; x += step) {
          const dx = (x - centerX) / maxRadiusX;
          const distNorm = Math.sqrt(dx * dx + dy * dy);

          // Feathered organic boundary dissolve
          if (distNorm > 1.05) continue;
          const edgeAlpha = Math.max(0, Math.min(1, Math.pow(1 - distNorm / 1.05, 0.85)));
          if (edgeAlpha < 0.04) continue;

          const idx = (Math.floor(y) * w + Math.floor(x)) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const a = imgData[idx + 3];

          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;

          if (a > 30 && brightness > 0.08) {
            const finalAlpha = Math.min(1, (brightness * 0.85 + 0.15) * edgeAlpha);

            // Dark Mode colors
            let colorDark: string;
            if (brightness > 0.6) {
              colorDark = `rgba(240, 249, 255, ${finalAlpha})`;
            } else if (brightness > 0.3) {
              colorDark = `rgba(56, 189, 248, ${finalAlpha * 0.9})`;
            } else {
              colorDark = `rgba(100, 116, 139, ${finalAlpha * 0.7})`;
            }

            // Light Mode colors
            let colorLight: string;
            if (brightness > 0.6) {
              colorLight = `rgba(15, 23, 42, ${finalAlpha * 0.95})`;
            } else if (brightness > 0.3) {
              colorLight = `rgba(30, 41, 59, ${finalAlpha * 0.85})`;
            } else {
              colorLight = `rgba(71, 85, 105, ${finalAlpha * 0.7})`;
            }

            const size = Math.max(0.7, brightness * 1.7);
            const dispersion = 20 + Math.random() * 25;
            const angle = Math.random() * Math.PI * 2;

            particles.push({
              homeX: x,
              homeY: y,
              x: x + Math.cos(angle) * dispersion,
              y: y + Math.sin(angle) * dispersion,
              vx: 0,
              vy: 0,
              driftAngle: Math.random() * Math.PI * 2,
              driftSpeed: 0.015 + Math.random() * 0.02,
              driftRadius: 5 + Math.random() * 12,
              brightness,
              baseAlpha: finalAlpha,
              size,
              colorDark,
              colorLight,
            });
          }
        }
      }
    };

    img.onload = () => {
      initParticleGrid();
    };

    if (img.complete && img.naturalWidth > 0) {
      initParticleGrid();
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      if (
        clientX >= -60 &&
        clientX <= rect.width + 60 &&
        clientY >= -60 &&
        clientY <= rect.height + 60
      ) {
        mouse.targetX = clientX;
        mouse.targetY = clientY;
        mouse.isOver = true;
        setIsHovered(true);

        // Update relative percentage for dynamic reveal spotlight
        const pctX = Math.round((clientX / rect.width) * 100);
        const pctY = Math.round((clientY / rect.height) * 100);
        setMousePos({ x: pctX, y: pctY });
      } else {
        mouse.targetX = -5000;
        mouse.targetY = -5000;
        mouse.isOver = false;
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      mouse.targetX = -5000;
      mouse.targetY = -5000;
      mouse.isOver = false;
      setIsHovered(false);
    };

    const handleResize = () => {
      initParticleGrid();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const spring = 0.08;
    const friction = 0.83;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      mouse.x += (mouse.targetX - mouse.x) * 0.22;
      mouse.y += (mouse.targetY - mouse.y) * 0.22;

      const isDark = document.documentElement.classList.contains("dark");
      const isMouseActive = mouse.isOver;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Idle drift: when not hovering, particles float softly
        p.driftAngle += p.driftSpeed;
        const driftX = Math.cos(p.driftAngle) * p.driftRadius;
        const driftY = Math.sin(p.driftAngle) * p.driftRadius;

        // When hovered, particles snap to crystal-clear home position
        let targetX = p.homeX;
        let targetY = p.homeY;

        if (!isMouseActive) {
          targetX += driftX;
          targetY += driftY;
        }

        // Distance from cursor
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Magnetic repulsion wave directly under cursor
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 20;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        const returnDx = targetX - p.x;
        const returnDy = targetY - p.y;
        p.vx += returnDx * spring;
        p.vy += returnDy * spring;

        p.vx *= friction;
        p.vy *= friction;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle dot
        ctx.fillStyle = isDark ? p.colorDark : p.colorLight;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[480px] lg:max-w-[540px] h-[520px] sm:h-[580px] lg:h-[640px] flex items-center justify-center select-none"
    >
      {/* 
        LAYER 1: The Real Studio Photograph
        - Blurred when NOT hovered (matching the particle cloud).
        - Revealed in crystal-clear focus on hover, dissolving seamlessly into background!
      */}
      <div
        className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse closest-side, black 65%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse closest-side, black 65%, transparent 100%)",
        }}
      >
        <img
          src={imageSrc}
          alt="Jagdeesh Kammari - Senior Software Engineer"
          className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            isHovered
              ? "opacity-95 blur-0 scale-100 contrast-115 brightness-100"
              : "opacity-30 blur-md scale-95 contrast-125 brightness-90"
          }`}
          style={{
            // Organic radial dissolve with zero square box edges
            maskImage: isHovered
              ? `radial-gradient(circle 260px at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)`
              : "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0) 95%)",
            WebkitMaskImage: isHovered
              ? `radial-gradient(circle 260px at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)`
              : "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0) 95%)",
            transition: "opacity 0.6s ease, filter 0.6s ease, transform 0.6s ease",
          }}
        />
      </div>

      {/* 
        LAYER 2: 20,000+ High-Volume Particle Matrix
        - Dissolved particle cloud that magnetically repels on hover and reveals the photo beneath!
      */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block cursor-crosshair z-10"
        style={{
          maskImage: "radial-gradient(ellipse closest-side, black 65%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse closest-side, black 65%, transparent 100%)",
        }}
      />

      {/* Floating minimal HUD pill */}
      <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-black/70 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-[10.5px] font-mono text-slate-700 dark:text-zinc-300 pointer-events-none flex items-center gap-2 shadow-sm z-20">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>Hover to reveal photo</span>
      </div>
    </div>
  );
}
