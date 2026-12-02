"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  FolderGit2,
  ExternalLink,
  Github,
  Layers,
  ArrowUpRight,
  Sparkles,
  Smartphone,
  Globe,
  Monitor,
  Terminal,
  Shield,
  Bot,
  Search,
  CheckCircle2,
  Cpu,
  Database,
  Radio,
  SlidersHorizontal,
} from "lucide-react";
import { projectsList, Project } from "@/data/projects";
import ProjectModal from "./ProjectModal";

const githubProjects = projectsList.filter((project) => Boolean(project.githubUrl));

const filterTabs = [
  { id: "all", label: "All GitHub Projects", count: githubProjects.length },
  {
    id: "dotnet",
    label: ".NET & C#",
    count: githubProjects.filter((p) => p.category === "dotnet" || p.technologies.includes("C#")).length,
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    count: githubProjects.filter((p) => p.category === "mobile").length,
  },
  {
    id: "desktop",
    label: "Desktop (WPF)",
    count: githubProjects.filter((p) => p.category === "desktop").length,
  },
  {
    id: "ai-tools",
    label: "AI & Dev Tools",
    count: githubProjects.filter((p) => p.category === "ai-tools").length,
  },
];

// Helper to render distinct architectural visual previews for each project
function renderProjectVisual(project: Project) {
  switch (project.id) {
    case "sim-sms-gateway":
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-sky-300 p-3 font-mono text-[11px] flex flex-col justify-between border border-sky-500/20 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              SIM 1 ACTIVE &bull; REST 8080
            </span>
            <span className="text-zinc-500">Android Daemon</span>
          </div>
          <div className="space-y-1 text-slate-300">
            <p className="text-[10px] text-zinc-400 font-sans">POST /api/sms/send</p>
            <p className="text-sky-300 font-semibold">{`{"to": "+9180963...", "status": "QUEUED"}`}</p>
          </div>
          <div className="text-[9px] text-zinc-400 flex items-center justify-between">
            <span>SQLite Buffer: 1,420 msgs</span>
            <span className="text-emerald-400">&#10003; 0 Cost Dispatches</span>
          </div>
        </div>
      );

    case "privacylens":
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-cyan-300 p-3 font-mono text-[11px] flex flex-col justify-between border border-cyan-500/20 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="text-cyan-400 font-semibold">.NET MAUI Security Auditor</span>
            <span className="text-emerald-400 font-semibold">100% Offline</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <div className="p-1 rounded bg-zinc-800/80 border border-zinc-700/50">
              <p className="text-zinc-400">Location</p>
              <p className="text-amber-400 font-bold">14 Apps</p>
            </div>
            <div className="p-1 rounded bg-zinc-800/80 border border-zinc-700/50">
              <p className="text-zinc-400">Camera</p>
              <p className="text-rose-400 font-bold">8 Apps</p>
            </div>
            <div className="p-1 rounded bg-zinc-800/80 border border-zinc-700/50">
              <p className="text-zinc-400">Audit Score</p>
              <p className="text-emerald-400 font-bold">92 / 100</p>
            </div>
          </div>
          <div className="text-[9.5px] text-zinc-400">Package Manager &bull; SQLite Cache Analysis</div>
        </div>
      );

    case "aipneumoScan":
    case "aipneumoscan":
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-indigo-300 p-3 font-mono text-[11px] flex flex-col justify-between border border-indigo-500/20 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="text-indigo-400 font-semibold">ONNX Runtime Neural Inference</span>
            <span className="text-sky-400">18ms Latency</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px]">
              <span className="text-zinc-300">Tensor Input: [1, 3, 224, 224]</span>
              <span className="text-emerald-400 font-semibold">Normal: 98.4%</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-sky-400 to-indigo-500 h-full w-[98%]" />
            </div>
          </div>
          <div className="text-[9px] text-zinc-500 font-sans italic">*Research &amp; experimental machine learning prototype</div>
        </div>
      );

    case "jstitch":
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-purple-300 p-3 font-mono text-[10.5px] flex flex-col justify-between border border-purple-500/20 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="text-purple-400 font-semibold">JSON ➔ C# POCO Generator</span>
            <span className="text-emerald-400">AST Parsed</span>
          </div>
          <div className="text-zinc-300 space-y-0.5 leading-tight">
            <p><span className="text-sky-400">public record</span> <span className="text-amber-300">ProductPayload</span> &#123;</p>
            <p className="pl-3"><span className="text-sky-400">public Guid</span> Id &#123; <span className="text-sky-400">get; init;</span> &#125;</p>
            <p className="pl-3"><span className="text-sky-400">public string</span> Title &#123; <span className="text-sky-400">get; init;</span> &#125;</p>
            <p>&#125;</p>
          </div>
        </div>
      );

    case "tasklydev":
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-sky-300 p-3 font-mono text-[11px] flex flex-col justify-between border border-sky-500/20 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="text-sky-400 font-semibold">.NET 10 &bull; Modern WPF Desktop</span>
            <span className="text-emerald-400">AOT Compiled</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="p-1.5 rounded bg-zinc-800/80">
              <span className="text-zinc-400 block">Startup Time</span>
              <span className="text-white font-bold">&lt; 0.4s</span>
            </div>
            <div className="p-1.5 rounded bg-zinc-800/80">
              <span className="text-zinc-400 block">RAM Overhead</span>
              <span className="text-white font-bold">&lt; 38 MB</span>
            </div>
          </div>
          <div className="text-[9.5px] text-zinc-400 flex items-center justify-between">
            <span>High-DPI Hardware Accelerated</span>
            <span className="text-sky-400">Fluent Theme</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="h-28 rounded-xl bg-slate-900 text-zinc-300 p-3 font-mono text-[11px] flex flex-col justify-between border border-zinc-800 shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-zinc-800 pb-1.5">
            <span className="text-sky-400 font-semibold">{project.categoryLabel}</span>
            <span className="text-emerald-400">&#10003; Production Ready</span>
          </div>
          <p className="text-[10px] text-zinc-400 line-clamp-2 leading-relaxed">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap gap-1">
            {project.technologies.slice(0, 3).map((t, idx) => (
              <span key={idx} className="text-[9px] bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-300">
                {t}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return githubProjects.filter((project) => {
      // Category match
      let matchesCategory = true;
      if (activeFilter === "dotnet") {
        matchesCategory =
          project.category === "dotnet" ||
          project.technologies.some((t) => t.includes(".NET") || t === "C#");
      } else if (activeFilter !== "all") {
        matchesCategory = project.category === activeFilter;
      }

      // Search match
      let matchesSearch = true;
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase().trim();
        const inTitle = project.title.toLowerCase().includes(query);
        const inSubtitle = project.subtitle.toLowerCase().includes(query);
        const inSummary = project.summary.toLowerCase().includes(query);
        const inTech = project.technologies.some((t) => t.toLowerCase().includes(query));
        const inProblem = project.problem.toLowerCase().includes(query);
        matchesSearch = inTitle || inSubtitle || inSummary || inTech || inProblem;
      }

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-slate-200 dark:border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-sky-400/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-indigo-400/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-700 dark:text-sky-400 text-xs font-mono uppercase tracking-wider mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              03. Open-Source Projects
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              GitHub Project Showcase. <br />
              <span className="text-slate-500 dark:text-zinc-400 font-normal">
                Open-source applications, libraries &amp; developer tools.
              </span>
            </h2>
          </div>

          <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono max-w-sm">
            Explore public repositories with detailed case studies, architecture, and technical contributions.
          </p>
        </div>

        {/* Filter Navigation Tabs + Search Input Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20 font-semibold"
                      : "bg-white dark:bg-white/[0.03] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-transparent"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="ml-1.5 text-[10px] font-mono opacity-80">({tab.count})</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by tech e.g. MAUI, WPF, SQLite..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-sky-500 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                &times;
              </button>
            )}
          </div>
        </div>

        {/* Results count message when searching */}
        {searchQuery && (
          <p className="text-xs font-mono text-slate-500 dark:text-zinc-400 mb-6">
            Found {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"} matching &quot;{searchQuery}&quot;
          </p>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-3xl bg-white dark:bg-[#0c0f17]/90 border border-slate-200 dark:border-white/[0.08] hover:border-sky-400 dark:hover:border-sky-500/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-2xl dark:shadow-none hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Accent glow line */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2.5px] opacity-40 group-hover:opacity-100 transition-opacity rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`,
                  }}
                />

                <div>
                  {/* Top Meta Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full border font-semibold"
                      style={{
                        borderColor: `${project.accentColor}50`,
                        color: project.accentColor,
                        backgroundColor: `${project.accentColor}12`,
                      }}
                    >
                      {project.type === "Open Source / GitHub"
                        ? "GitHub OSS"
                        : project.type === "NuGet Package"
                          ? "NuGet Package"
                          : "Enterprise"}
                    </span>

                    <span className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Tactile Architectural Visual Header */}
                  <div className="mb-4">
                    {renderProjectVisual(project)}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-sky-600 dark:text-sky-400 font-medium mb-3 line-clamp-1">
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed mb-5 line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[10px] font-mono text-slate-400 dark:text-zinc-500 px-1.5 py-0.5">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors py-1 group/btn after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                    aria-label={`Inspect ${project.title} case study`}
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                        title="View Source on GitHub"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-slate-500 dark:text-zinc-400">
            <p className="text-base font-semibold">No projects found matching your search.</p>
            <button
              onClick={() => {
                setActiveFilter("all");
                setSearchQuery("");
              }}
              className="mt-3 px-4 py-2 text-xs rounded-xl bg-sky-500 text-white font-medium shadow-xs"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
