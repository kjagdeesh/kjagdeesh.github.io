"use client";

import { ArrowUp, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { personalInfo } from "@/data/personal";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-[#06080d] text-slate-600 dark:text-zinc-400 text-xs overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/[0.06]">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1 text-slate-900 dark:text-white font-semibold text-sm">
              <Code2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Jagdeesh Kammari</span>
              <span className="text-slate-400 dark:text-zinc-500">&bull;</span>
              <span className="text-slate-600 dark:text-zinc-400 font-normal">Senior Software Engineer</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-zinc-500 font-mono">
              High-scale multi-platform engineering &bull; Hyderabad, India
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] transition-all flex items-center gap-1.5 shadow-sm"
            aria-label="Scroll back to top"
          >
            <span className="text-[11px] font-mono">Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-zinc-500 font-mono text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Jagdeesh Kammari. Designed &amp; engineered for production reliability.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-zinc-300 transition-colors"
            >
              GitHub
            </a>
            <span>&bull;</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-zinc-300 transition-colors"
            >
              LinkedIn
            </a>
            <span>&bull;</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-slate-900 dark:hover:text-zinc-300 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
