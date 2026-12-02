"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Server,
  Smartphone,
  Monitor,
  Database,
  Globe,
  Wrench,
  CheckCircle,
  Sparkles,
  Layers,
} from "lucide-react";
import { skillCategories, SkillCategory } from "@/data/skills";

const categoryIcons: Record<string, React.ElementType> = {
  backend: Server,
  mobile: Smartphone,
  desktop: Monitor,
  data: Database,
  frontend: Globe,
  tools: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayedCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-slate-200 dark:border-white/[0.06] bg-slate-50/50 dark:bg-[#080a0f]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-mono uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              02. Technical Arsenal
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Verified Technical Stack. <br />
              <span className="text-slate-500 dark:text-zinc-400 font-normal">Cross-Platform Engineering Depth.</span>
            </h2>
          </div>

          <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono max-w-xs">
            * Every listed capability represents hands-on production code, verified against enterprise deliverables and repositories.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-slate-200 dark:border-white/[0.06]">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeCategory === "all"
                ? "bg-sky-500 text-white shadow-md shadow-sky-500/25"
                : "bg-white dark:bg-white/[0.03] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-transparent"
            }`}
          >
            All Disciplines ({skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0)})
          </button>

          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.category] || Layers;
            const isSelected = activeCategory === cat.category;
            return (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-sky-500 text-white shadow-md shadow-sky-500/25"
                    : "bg-white dark:bg-white/[0.03] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => {
              const Icon = categoryIcons[category.category] || Layers;
              return (
                <motion.div
                  key={category.category}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-white dark:bg-[#0d1017]/80 border border-slate-200 dark:border-white/[0.08] p-6 hover:border-sky-400 dark:hover:border-sky-500/40 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white tracking-tight">
                          {category.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.04]">
                        {category.skills.length} Skills
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed mb-5">
                      {category.description}
                    </p>

                    {/* Skills Badges with Deep Context Tags */}
                    <div className="space-y-2.5">
                      {category.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100/80 dark:hover:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.04] transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors flex items-center gap-1.5">
                              {skill.featured && (
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                              )}
                              {skill.name}
                            </span>
                            {skill.featured && (
                              <span className="text-[10px] font-mono text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-200 dark:border-sky-500/20 font-medium">
                                Core
                              </span>
                            )}
                          </div>

                          {skill.tags && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {skill.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="text-[10px] font-mono text-slate-600 dark:text-zinc-400 px-1.5 py-0.5 rounded bg-white dark:bg-black/40 border border-slate-200 dark:border-white/[0.04]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
