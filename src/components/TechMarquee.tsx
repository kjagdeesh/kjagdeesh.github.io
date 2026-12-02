"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Layers,
  Server,
  Smartphone,
  Monitor,
  Database,
  Radio,
  Zap,
  ShieldCheck,
} from "lucide-react";

const marqueeItems = [
  { label: ".NET Core 8 & 10", icon: Server },
  { label: "C# 12 & Modern OOP", icon: Code2 },
  { label: ".NET MAUI Cross-Platform", icon: Smartphone },
  { label: "WPF Enterprise Desktop", icon: Monitor },
  { label: "ASP.NET Core REST APIs", icon: Zap },
  { label: "Microsoft SQL Server & T-SQL", icon: Database },
  { label: "Legacy VB6 Modernization", icon: Layers },
  { label: "On-Device ONNX AI Models", icon: Cpu },
  { label: "RedPark Hardware Protocols", icon: Radio },
  { label: "SQLite Offline Caching", icon: Database },
  { label: "Full SDLC Ownership", icon: ShieldCheck },
  { label: "Play Store & TestFlight Releases", icon: Smartphone },
];

export default function TechMarquee() {
  // Duplicate array for seamless infinite loop
  const duplicatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative py-4 border-y border-slate-200/80 dark:border-white/[0.06] bg-slate-50/80 dark:bg-[#07090f] overflow-hidden">
      {/* Gradient edge masks for smooth fading on the sides */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-[#07090f] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-[#07090f] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee">
        {duplicatedItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2 mx-4 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-xs font-mono text-slate-700 dark:text-zinc-300 shadow-xs hover:border-sky-400 dark:hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-300 transition-colors shrink-0"
            >
              <Icon className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span className="font-medium whitespace-nowrap">{item.label}</span>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
