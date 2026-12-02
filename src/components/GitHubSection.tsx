"use client";

import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  GitFork,
  Star,
  Terminal,
  FolderGit2,
  Code2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { personalInfo } from "@/data/personal";

const githubRepos = [
  {
    name: "Sim-SMS-Gateway",
    url: "https://github.com/kjagdeesh/Sim-SMS-Gateway",
    description: "Android-based SMS gateway utilizing device SIM to send and receive messages via REST APIs with SQLite storage and web UI.",
    language: "Kotlin / Java",
    langColor: "#F59E0B",
    topics: ["android", "rest-api", "sms-gateway", "sqlite", "local-server"],
  },
  {
    name: "PrivacyLens",
    url: "https://github.com/kjagdeesh/PrivacyLens",
    description: "Android privacy and permission audit dashboard built with .NET MAUI. Inspects apps and permissions with on-device SQLite caching.",
    language: "C# / .NET MAUI",
    langColor: "#38BDF8",
    topics: ["dotnet-maui", "csharp", "security", "android-permissions", "mvvm"],
  },
  {
    name: "AIPneumoScan",
    url: "https://github.com/kjagdeesh/AIPneumoScan",
    description: "Cross-platform .NET MAUI application running local ONNX machine learning model for chest X-ray image classification (Experimental AI).",
    language: "C# / ONNX",
    langColor: "#818CF8",
    topics: ["dotnet-maui", "onnx-runtime", "machine-learning", "computer-vision"],
  },
  {
    name: "JStitch",
    url: "https://github.com/kjagdeesh/JStitch",
    description: "High-performance JSON visualizer, schema tree inspector, and automatic strongly-typed C# POCO model generator.",
    language: "C# / .NET",
    langColor: "#34D399",
    topics: ["csharp", "json-visualizer", "poco-generator", "developer-tools"],
  },
  {
    name: "TasklyDev",
    url: "https://github.com/kjagdeesh/TasklyDev",
    description: "Modern high-performance Windows developer cockpit and process manager built using C#, modern WPF, and .NET 10.",
    language: "C# / WPF (.NET 10)",
    langColor: "#60A5FA",
    topics: ["dotnet-10", "wpf", "windows-desktop", "productivity", "csharp"],
  },
  {
    name: "EmailStudio",
    url: "https://github.com/kjagdeesh/EmailStudio",
    description: "Specialized C# and .NET email template engineering hub with dynamic CSS inlining, variable binding, and SMTP testing.",
    language: "C# / ASP.NET",
    langColor: "#EC4899",
    topics: ["csharp", "email-templates", "smtp-testing", "razor", "html"],
  },
];

export default function GitHubSection() {
  return (
    <section className="relative py-20 border-t border-slate-200 dark:border-white/[0.06] bg-slate-50/60 dark:bg-[#080b12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Strip with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-700 dark:text-sky-400 text-xs font-mono uppercase tracking-wider mb-2">
              <Github className="w-3.5 h-3.5" />
              Open Source Repositories
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Public GitHub Activity &amp; Tooling
            </h2>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-200 dark:border-white/[0.1] hover:border-sky-400/40 text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
          >
            <Github className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Visit @kjagdeesh on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </a>
        </motion.div>

        {/* Repositories 2x3 Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {githubRepos.map((repo, idx) => (
            <motion.a
              key={idx}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group p-5 rounded-2xl bg-white dark:bg-[#0b0e16] border border-slate-200 dark:border-white/[0.06] hover:border-sky-400 dark:hover:border-sky-500/40 hover:bg-slate-50 dark:hover:bg-[#0e121d] transition-all flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 font-semibold text-sm transition-colors">
                    <FolderGit2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span className="truncate">{repo.name}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors shrink-0" />
                </div>

                <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed mb-4 line-clamp-3">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.topics.slice(0, 3).map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.04]"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-white/[0.04] flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  {repo.language}
                </span>

                <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400/80 group-hover:text-sky-700 dark:group-hover:text-sky-300 font-medium">
                  Inspect &rarr;
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
