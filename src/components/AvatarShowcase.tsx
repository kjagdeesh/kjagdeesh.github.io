"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Code2,
  Smartphone,
  Monitor,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface AvatarShowcaseProps {
  imageSrc?: string;
}

export default function AvatarShowcase({ imageSrc = "/jagdeesh-portrait.jpg" }: AvatarShowcaseProps) {
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Parallax Tilt state
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-md mx-auto flex items-center justify-center p-4 [perspective:1000px] cursor-pointer"
    >
      {/* Outer ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-purple-500/20 rounded-full blur-3xl opacity-60 animate-pulse pointer-events-none" />

      {/* 3D Tilted Card Container */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-3xl p-[2px] bg-gradient-to-b from-sky-400/40 via-white/10 to-purple-500/30 dark:from-sky-500/40 dark:via-white/[0.08] dark:to-purple-500/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl group"
      >
        <div className="w-full h-full rounded-[22px] bg-slate-900 overflow-hidden relative border border-white/20">
          {!imageError ? (
            /* Real Studio Portrait (Cinematic B&W with High Key Contrast) */
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={imageSrc}
                alt="Jagdeesh Kammari - Senior Software Engineer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale contrast-125 brightness-95 group-hover:filter-none transition-[filter,transform] duration-700"
                onError={() => setImageError(true)}
              />

              {/* Dynamic Glare Effect */}
              <motion.div
                style={{
                  background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.25) 0%, transparent 60%)`,
                }}
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Editorial cinematic vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none" />

              {/* Inacio Nakiti style badge: Live Status */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1.5 text-[10px] font-mono text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>HYDERABAD &bull; AVAILABLE</span>
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
              <div className="w-20 h-20 rounded-2xl bg-sky-500 flex items-center justify-center text-3xl font-bold font-mono">
                JK
              </div>
              <h4 className="mt-3 font-bold text-sm">Jagdeesh Kammari</h4>
              <p className="text-xs text-sky-400 font-mono">Senior Software Engineer</p>
            </div>
          )}

          {/* Bottom Editorial Caption */}
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3.5 py-2 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 shadow-xl">
            <div>
              <p className="text-[12px] font-bold text-white tracking-tight">Jagdeesh Kammari</p>
              <p className="text-[10px] font-mono text-sky-400">Senior .NET / C# Engineer</p>
            </div>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
              Available for opportunities
            </span>
          </div>
        </div>

        {/* Floating Architectural Badge: .NET MAUI */}
        <motion.div
          style={{ transform: "translateZ(35px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-3 -right-3 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#0c0f17]/95 border border-slate-200 dark:border-white/[0.15] shadow-xl backdrop-blur-md flex items-center gap-1.5 text-[11px] font-mono text-slate-900 dark:text-zinc-200"
        >
          <Smartphone className="w-3.5 h-3.5 text-sky-500" />
          <span className="font-semibold">.NET MAUI</span>
        </motion.div>

        {/* Floating Architectural Badge: C# 12 & .NET Core */}
        <motion.div
          style={{ transform: "translateZ(30px)" }}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#0c0f17]/95 border border-slate-200 dark:border-white/[0.15] shadow-xl backdrop-blur-md flex items-center gap-1.5 text-[11px] font-mono text-slate-900 dark:text-zinc-200"
        >
          <Code2 className="w-3.5 h-3.5 text-indigo-500" />
          <span className="font-semibold">C# 12 &bull; Web API</span>
        </motion.div>

        {/* Floating Architectural Badge: 7+ Years Experience */}
        <motion.div
          style={{ transform: "translateZ(25px)" }}
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 -right-5 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-white/95 dark:bg-[#0c0f17]/95 border border-slate-200 dark:border-white/[0.15] shadow-xl backdrop-blur-md flex items-center gap-1.5 text-[10.5px] font-mono text-slate-900 dark:text-zinc-200"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span className="font-semibold">7+ Yrs Exp</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
