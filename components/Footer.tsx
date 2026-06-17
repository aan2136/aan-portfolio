"use client";

import { Cpu, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 py-12 select-none bg-bg-dark/40 font-sans z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <p className="text-xs text-brand-ice/70">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-[10px] text-brand-light/40 tracking-wider uppercase font-mono">
            Crafted for speed, semantic retrieval & user alignment
          </p>
        </div>

        {/* Middle network status metrics */}
        <div className="flex items-center gap-6 font-mono text-[9px] text-brand-light/30 uppercase">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald shadow-[0_0_5px_#10b981]" />
            <span>NODE_LATENCY: 14MS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3 h-3 text-accent-cyan" />
            <span>MODEL: DISTILLED_AGENT_V2</span>
          </div>
        </div>

        {/* Right scroll to top action */}
        <button
          onClick={handleScrollTop}
          className="group flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-brand-light/50 hover:text-accent-cyan transition-colors"
          aria-label="Scroll back to top of the page"
        >
          <span>Return Top</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
