"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Cpu,
  Monitor,
  Smartphone,
  Radio,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Zap,
} from "lucide-react";

const advantages = [
  {
    icon: Layers,
    title: "True Multi-Platform Architecture",
    badge: "Cross-Platform",
    highlight: "1 Unified Engine &bull; 3 Operating Systems",
    description:
      "Unlike developers restricted to a single platform, I engineer unified C# domain architectures that power .NET MAUI mobile apps (iOS & Android), high-DPI Windows desktop clients (WPF), and scalable cloud micro-APIs.",
    standardVs: {
      standard: "Siloed in a single framework, duplicating logic across stacks",
      jagdeesh: "Single cohesive C# codebase delivering native performance everywhere",
    },
    accent: "from-sky-500/10 to-indigo-500/10",
    border: "group-hover:border-sky-400",
  },
  {
    icon: Cpu,
    title: "Legacy Re-platforming & Modernization",
    badge: "Mission-Critical",
    highlight: "VB 6.0 ➔ Modern WPF Migration",
    description:
      "Proven ability to reverse-engineer undocumented legacy monoliths without business disruption. Successfully replatformed a complex 1990s Visual Basic 6.0 bankruptcy litigation suite into high-performance C# WPF.",
    standardVs: {
      standard: "Avoids complex legacy codebases; risks regressions",
      jagdeesh: "Safely migrates legacy systems with 100% data fidelity and modern MVVM",
    },
    accent: "from-indigo-500/10 to-purple-500/10",
    border: "group-hover:border-indigo-400",
  },
  {
    icon: Radio,
    title: "Physical Hardware & Low-Level Protocols",
    badge: "Hardware & IoT",
    highlight: "RedPark &bull; QingYun &bull; Serial Cables",
    description:
      "Hands-on expertise communicating with physical field devices over hardware serial cables for industrial elevator diagnostics, as well as integrating enterprise barcode scanners and local SQLite offline caches.",
    standardVs: {
      standard: "Limited to basic cloud HTTP request/response handling",
      jagdeesh: "Integrates hardware serial baud rates, barcode sensors, and offline queues",
    },
    accent: "from-purple-500/10 to-pink-500/10",
    border: "group-hover:border-purple-400",
  },
  {
    icon: ShieldCheck,
    title: "Full-Lifecycle Senior Ownership",
    badge: "End-to-End SDLC",
    highlight: "Inception ➔ Store Publishing ➔ Production",
    description:
      "7+ years owning the entire software engineering lifecycle, from requirements triage and architecture design through profiling, release deployment, and post-launch maintenance.",
    standardVs: {
      standard: "Requires constant supervision; hands off at deployment",
      jagdeesh: "Autonomous technical ownership from architecture whiteboard to production",
    },
    accent: "from-emerald-500/10 to-sky-500/10",
    border: "group-hover:border-emerald-400",
  },
];

export default function SeniorAdvantage() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-slate-200 dark:border-white/[0.06] bg-slate-50/50 dark:bg-[#080b12]/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-mono uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5" />
              The Senior Engineer Difference
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Why Companies Trust My Work. <br />
              <span className="text-slate-500 dark:text-zinc-400 font-normal">
                Beyond Generic Coding: Architectural Depth.
              </span>
            </h2>
          </div>

          <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono max-w-sm">
            What separates senior multi-platform engineering from standard template development.
          </p>
        </div>

        {/* 2x2 Bento Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-3xl bg-white dark:bg-[#0c0f17]/90 border border-slate-200 dark:border-white/[0.08] p-7 sm:p-8 transition-all duration-300 shadow-sm hover:shadow-xl dark:shadow-none hover:-translate-y-1 overflow-hidden flex flex-col justify-between`}
              >
                {/* Background subtle gradient aura */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${adv.accent} opacity-40 group-hover:opacity-100 transition-opacity pointer-events-none`}
                />

                <div className="relative z-10">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-white group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                    </div>

                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-white/[0.08] font-semibold">
                      {adv.badge}
                    </span>
                  </div>

                  {/* Title & Highlight */}
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-1.5">
                    {adv.title}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 mb-4">
                    {adv.highlight}
                  </p>

                  {/* Narrative Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed mb-6">
                    {adv.description}
                  </p>
                </div>

                {/* Comparison Box */}
                <div className="relative z-10 pt-4 border-t border-slate-100 dark:border-white/[0.06] space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04] flex items-start gap-2 text-slate-500 dark:text-zinc-400">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span className="text-[11.5px] leading-snug">
                      <strong className="text-slate-700 dark:text-zinc-300 font-medium">Standard Approach:</strong> {adv.standardVs.standard}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 flex items-start gap-2 text-slate-800 dark:text-zinc-200 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-[11.5px] leading-snug">
                      <strong className="text-sky-700 dark:text-sky-300">Jagdeesh&apos;s Standard:</strong> {adv.standardVs.jagdeesh}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
