"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { research } from "@/data/research";

export default function Research() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleAbstract = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="research" className="py-28 relative scroll-mt-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent-cyan mb-2">
            04 // ACADEMICS
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-ice font-light uppercase">
            Research Papers
          </h2>
          <div className="w-16 h-[1px] bg-accent-cyan mt-4 shadow-[0_0_8px_#06b6d4]" />
        </div>

        {/* Timeline List */}
        <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-[1px] before:bg-white/5">
          {research.map((paper, idx) => {
            const isExpanded = expandedIndex === idx;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline center node dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-cyan border border-bg-dark shadow-[0_0_8px_#06b6d4] z-20" />

                {/* Date display side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:text-right flex items-center md:justify-end">
                  <span className="font-serif text-3xl text-accent-cyan/80 font-light pr-4">
                    {paper.year}
                  </span>
                </div>

                {/* Card side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-4">
                  <div className="glass p-6 rounded-2xl hover:border-accent-cyan/20 transition-all duration-300">
                    {/* Venue */}
                    <span className="text-[10px] font-mono tracking-widest text-accent-violet uppercase block mb-3">
                      {paper.venue}
                    </span>

                    {/* Paper Title */}
                    <h3 className="text-base md:text-lg text-brand-ice font-semibold mb-3 leading-snug">
                      {paper.title}
                    </h3>

                    {/* Authors (Highlighting Aan) */}
                    <p className="text-xs text-brand-light/60 mb-4 font-mono uppercase">
                      {paper.authors.split(", ").map((author, index) => {
                        const isAan = author.toLowerCase().includes("aan");
                        return (
                          <span key={author}>
                            {index > 0 && ", "}
                            <span className={isAan ? "text-accent-cyan font-semibold underline decoration-accent-cyan/30" : ""}>
                              {author}
                            </span>
                          </span>
                        );
                      })}
                    </p>

                    {/* Expand Abstract Button */}
                    <div className="flex flex-wrap items-center gap-4 justify-between pt-4 border-t border-white/5">
                      <button
                        onClick={() => toggleAbstract(idx)}
                        className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-brand-light/50 hover:text-accent-cyan transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <span>Close abstract_</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>Read abstract_</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                      {/* PDF / Github Links */}
                      <div className="flex gap-2">
                        {paper.pdfUrl && (
                          <a
                            href={paper.pdfUrl}
                            className="p-2 rounded bg-white/2 border border-white/5 text-brand-ice/70 hover:text-accent-cyan hover:border-accent-cyan/25 transition-all"
                            title="Read PDF"
                          >
                            <FileText className="w-4 h-4" />
                          </a>
                        )}
                        {paper.githubUrl && (
                          <a
                            href={paper.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded bg-white/2 border border-white/5 text-brand-ice/70 hover:text-accent-cyan hover:border-accent-cyan/25 transition-all"
                            title="GitHub Repository"
                          >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Abstract Content Sheet */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-dashed border-white/5 space-y-2 text-brand-ice/70 text-xs md:text-sm leading-relaxed bg-white/1 p-4 rounded-xl">
                            <span className="text-[10px] font-mono uppercase text-accent-cyan block mb-1 flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5" /> Abstract
                            </span>
                            <p>{paper.abstract}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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