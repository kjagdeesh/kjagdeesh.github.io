"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
  Cpu,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  Layers,
  ChevronRight,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import DissolvedParticlePortrait from "./DissolvedParticlePortrait";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-32 sm:pt-36 pb-20 overflow-hidden w-full max-w-full bg-slate-50/70 dark:bg-[#07080b] transition-colors duration-300">
      {/* Ambient background glows for Light and Dark modes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] max-w-full h-[450px] bg-gradient-to-tr from-sky-400/10 via-indigo-400/10 to-transparent blur-[140px] pointer-events-none rounded-full dark:from-sky-500/15 dark:via-indigo-500/10" />
      <div className="absolute -top-32 right-10 w-[320px] h-[320px] bg-violet-500/10 dark:bg-violet-500/15 blur-[120px] pointer-events-none" />

      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-30 pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Editorial Headline & High-Impact Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] backdrop-blur-md mb-6 shadow-sm"
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Senior Software Engineer
              </span>
              <span className="w-px h-3.5 bg-slate-300 dark:bg-white/10" />
              <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-zinc-400">
                <MapPin className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                Hyderabad &bull; UTC+05:30
              </span>
            </motion.div>

            {/* Inacio Nakiti style Architectural Index tag */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-xs text-sky-600 dark:text-sky-400 uppercase tracking-widest mb-3 flex items-center gap-2"
            >
              <span>[01]</span>
              <span>Architecture &bull; Full-Lifecycle Systems</span>
            </motion.div>

            {/* Giant Editorial Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] mb-6"
            >
              Engineering High-Scale{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 dark:from-sky-400 dark:via-indigo-300 dark:to-purple-400">
                .NET & Cross-Platform
              </span>{" "}
              Solutions.
            </motion.h1>

            {/* Positioning Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-zinc-300 max-w-2xl leading-relaxed mb-8"
            >
              <strong className="text-slate-900 dark:text-white font-semibold">7+ years</strong> designing and scaling enterprise-grade distributed systems, modern .NET MAUI mobile apps, and robust C# backends for mission-critical platforms.
            </motion.p>

            {/* Inacio Nakiti Dual-Choice Action Gate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mb-8"
            >
              {/* Option 1: Explore Works */}
              <button
                onClick={() => scrollToSection("projects")}
                className="group p-4 rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-sky-500/50 dark:hover:border-sky-400/50 shadow-sm hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1.5">
                  <span>01 &bull; THE WORKS</span>
                  <ArrowUpRight className="w-4 h-4 text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  Featured Projects (8)
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-zinc-400 font-light mt-0.5">
                  Open-source apps &amp; developer tools
                </p>
              </button>

              {/* Option 2: Career Timeline */}
              <button
                onClick={() => scrollToSection("experience")}
                className="group p-4 rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-indigo-500/50 dark:hover:border-indigo-400/50 shadow-sm hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1.5">
                  <span>02 &bull; CAREER</span>
                  <ChevronRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  7+ Yrs Track Record
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-zinc-400 font-light mt-0.5">
                  Architecture &bull; Delivery &bull; Engineering
                </p>
              </button>
            </motion.div>

            {/* CTAs and Direct Contact Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="px-6 py-3 rounded-full bg-slate-900 hover:bg-sky-600 dark:bg-white dark:hover:bg-sky-400 text-white dark:text-slate-900 font-medium text-sm transition-all duration-200 shadow-md flex items-center gap-2 group"
              >
                Get In Touch
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                onClick={handleCopy}
                className="px-4 py-3 rounded-full bg-white dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-600 dark:text-zinc-300 font-mono text-xs border border-slate-200 dark:border-white/[0.08] transition-all duration-200 flex items-center gap-2"
                title="Click to copy email"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>{personalInfo.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Column: Inacio Nakiti Interactive Dissolved Particle Portrait (No Frame, Blends into Background) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-lg flex items-center justify-center"
            >
              <DissolvedParticlePortrait imageSrc="/jagdeesh-portrait.jpg" />

              {/* Minimal floating tech accent pills */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/80 dark:bg-black/70 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-[10.5px] font-mono text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 shadow-sm pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Jagdeesh Kammari</span>
              </div>

              <div className="absolute bottom-6 left-4 px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-black/70 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-800 dark:text-zinc-200 shadow-sm flex items-center gap-2 pointer-events-none">
                <Code2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>.NET Core &bull; C# 12 &bull; MAUI</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
