"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  Package,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  ArrowRight,
} from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#0c0f17] border border-slate-200 dark:border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden z-10 text-left flex flex-col"
          >
            {/* Header Bar */}
            <div className="shrink-0 bg-white/95 dark:bg-[#0c0f17]/90 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between z-20">
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-zinc-300">
                  {project.type} &bull; {project.categoryLabel}
                </span>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="min-h-0 overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* Title & Subtitle */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] text-sky-700 dark:text-sky-300 border border-slate-200 dark:border-white/[0.08]">
                    {project.badge || "Verified Architecture"}
                  </span>
                  {project.anonymizedNote && (
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 font-medium">
                      Enterprise Deployment
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-300">
                  {project.subtitle}
                </p>
              </div>

              {/* Links Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-colors shadow-md shadow-sky-500/20"
                  >
                    <Github className="w-4 h-4" />
                    <span>Inspect Source on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                )}
                {project.packageUrl && (
                  <a
                    href={project.packageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-200 font-semibold text-xs transition-colors"
                  >
                    <Package className="w-4 h-4" />
                    <span>View NuGet Package</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                )}
                {project.anonymizedNote && (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-zinc-300 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{project.anonymizedNote}</span>
                  </div>
                )}
              </div>

              {/* Overview & High-Level Summary */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-3">
                <h3 className="text-xs uppercase font-mono tracking-widest text-slate-600 dark:text-zinc-300 flex items-center gap-2 font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  Architectural Summary
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-zinc-200 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-rose-50/70 dark:bg-rose-500/[0.03] border border-rose-200 dark:border-rose-500/20 space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-wider text-rose-700 dark:text-rose-400 font-semibold flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" />
                    The Engineering Problem
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-sky-50/70 dark:bg-sky-500/[0.03] border border-sky-200 dark:border-sky-500/20 space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-wider text-sky-700 dark:text-sky-400 font-semibold flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    Engineered Solution
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Personal Responsibilities */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-mono tracking-widest text-slate-600 dark:text-zinc-300 flex items-center gap-2 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  Actual Engineering Responsibilities &amp; Contributions
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.responsibilities.map((resp, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-700 dark:text-zinc-200 leading-relaxed">
                        {resp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Capabilities */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-mono tracking-widest text-slate-600 dark:text-zinc-300 flex items-center gap-2 font-semibold">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Key Product Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.04] text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/[0.08] space-y-3">
                <h4 className="text-xs uppercase font-mono tracking-widest text-slate-600 dark:text-zinc-300 font-semibold">
                  Technologies &amp; Tools Deployed
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-white/[0.04] text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
