"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Layers,
  Terminal,
  Shield,
  Smartphone,
  Server,
  Monitor,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { personalInfo } from "@/data/personal";

const engineeringPillars = [
  {
    icon: Server,
    title: "Backend & Enterprise APIs",
    description:
      "Architecting dependable ASP.NET Core and Web API micro-endpoints, high-throughput JSON processing, and optimized T-SQL stored procedures on Microsoft SQL Server.",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile",
    description:
      "Crafting production-grade mobile applications with .NET MAUI and Xamarin (iOS & Android), integrating barcode scanners, local SQLite caching, and store deployment to Google Play & TestFlight.",
  },
  {
    icon: Monitor,
    title: "Desktop Modernization & WPF",
    description:
      "Re-platforming complex legacy desktop monoliths (such as Visual Basic 6.0 litigation tools) into modernized, responsive, and hardware-accelerated C# WPF clients.",
  },
  {
    icon: Shield,
    title: "End-to-End Lifecycle & Support",
    description:
      "Hands-on execution across requirements analysis, technical design, performance profiling, production rollouts, and long-term client maintenance.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-slate-200 dark:border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-700 dark:text-sky-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Terminal className="w-3.5 h-3.5" />
            01. Background &amp; Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Architecture with Purpose. <br />
            <span className="text-slate-500 dark:text-zinc-400 font-normal">Engineering for Long-Term Reliability.</span>
          </h2>
        </motion.div>

        {/* Editorial Layout: Story & Competencies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Narrative Bio with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-slate-600 dark:text-zinc-300 leading-relaxed text-base sm:text-lg"
          >
            <p>
              I am a <strong className="text-slate-900 dark:text-white font-semibold">Senior Software Engineer</strong> based in{" "}
              <strong className="text-slate-900 dark:text-white font-semibold">Hyderabad, India</strong>, with over seven years of dedicated experience turning complex enterprise requirements into dependable, high-performance software. My career has centered on architecting solutions where stability, latency, and usability are paramount.
            </p>

            <p>
              My expertise spans the entire <strong className="text-slate-800 dark:text-zinc-100 font-medium">.NET ecosystem</strong>: from backend REST services built with ASP.NET Core and ADO.NET, to cross-platform mobile apps targeting Android and iOS using <strong className="text-slate-800 dark:text-zinc-100 font-medium">.NET MAUI and Xamarin</strong>, to desktop engineering with <strong className="text-slate-800 dark:text-zinc-100 font-medium">WPF</strong>.
            </p>

            <p>
              I have led technical deliveries for high-profile enterprise clients, including showroom management mobile apps, specialized industrial iOS diagnostics that communicate over hardware cables, and the modernization of a legacy Visual Basic 6.0 bankruptcy system into a modern WPF client.
            </p>

            {/* Core Values Strip */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-slate-800 dark:text-zinc-200">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <span>Zero-Fluff, Production-Proven Code</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Enterprise Security &amp; Offline Caching</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Full SDLC: Inception to App Store</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                <span>Deep Debugging &amp; Rapid Root-Cause Triage</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Architectural Pillars with Staggered Scroll Reveal */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 dark:text-zinc-400 mb-2">
              Core Engineering Competencies
            </h3>
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-sky-400 dark:hover:border-sky-500/30 hover:bg-slate-50 dark:hover:bg-white/[0.04] shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
