"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Layers, Terminal } from "lucide-react";
import { projects } from "@/data/projects";

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(selectedTag));

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-28 relative scroll-mt-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent-cyan mb-2">
              03 // PORTFOLIO
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-ice font-light uppercase">
              Featured Work
            </h2>
            <div className="w-16 h-[1px] bg-accent-cyan mt-4 shadow-[0_0_8px_#06b6d4]" />
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs tracking-wider uppercase font-mono transition-all duration-300 ${
                  selectedTag === tag
                    ? "bg-accent-cyan text-bg-dark font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                    : "bg-white/5 text-brand-ice/70 border border-white/5 hover:border-brand-light/35 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isExpanded = expandedId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 80, damping: 15 }}
                  className="glass p-6 md:p-8 rounded-2xl border border-white/5 hover:border-accent-cyan/20 transition-all duration-300 relative group overflow-hidden"
                >
                  {/* Neon top highlight stripe on featured */}
                  {project.featured && (
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-blue shadow-[0_0_10px_#06b6d4]" />
                  )}

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    {/* Basic Info */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl md:text-2xl text-brand-ice font-light tracking-wide">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="text-[10px] tracking-wider uppercase font-mono px-2 py-0.5 rounded border border-accent-cyan/30 text-accent-cyan bg-accent-cyan/5">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="text-brand-ice/75 text-sm md:text-base leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono tracking-wider text-brand-light/60 px-2.5 py-1 rounded bg-white/2 border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Items */}
                    <div className="flex items-center gap-3 self-end md:self-start">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-full bg-white/2 border border-white/5 text-brand-ice/85 hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
                        title="View Source Code"
                      >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                        </svg>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 rounded-full bg-white/2 border border-white/5 text-brand-ice/85 hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
                          title="View Live Site"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Expand Details Trigger */}
                  <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="flex items-center gap-1.5 text-xs text-brand-light/60 hover:text-accent-cyan transition-colors font-mono tracking-wider uppercase"
                    >
                      {isExpanded ? (
                        <>
                          <span>Minimize specs_</span>
                          <ChevronUp className="w-4 h-4 animate-bounce" />
                        </>
                      ) : (
                        <>
                          <span>Analyze architecture_</span>
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2 text-[10px] text-brand-light/40 font-mono uppercase">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>SECURE SCHEMA</span>
                    </div>
                  </div>

                  {/* Expandable Specifications Sheet */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 pt-6 border-t border-dashed border-white/5 space-y-4 text-brand-ice/70 text-xs md:text-sm leading-relaxed bg-white/1 rounded-xl p-4 md:p-6 border border-white/2">
                          <h4 className="text-accent-cyan font-semibold uppercase font-mono flex items-center gap-2 mb-2">
                            <Layers className="w-4 h-4" /> Architecture Details & Accomplishments
                          </h4>
                          <p>{project.longDescription}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                            <div>
                              <span className="text-brand-light/50 font-mono text-[10px] uppercase block mb-1">
                                Scope Focus
                              </span>
                              <span className="text-brand-ice font-medium">
                                Parameter tuning, chunk semantic alignment, speed optimization.
                              </span>
                            </div>
                            <div>
                              <span className="text-brand-light/50 font-mono text-[10px] uppercase block mb-1">
                                Performance Metric
                              </span>
                              <span className="text-accent-emerald font-semibold">
                                State verified: 100% locally sandbox testing compatibility.
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}