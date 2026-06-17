"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Database, Flame } from "lucide-react";
import { profile } from "@/data/profile";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  const stats = [
    { value: "02+", label: "Research Papers" },
    { value: "03+", label: "Open-Source AI Tools" },
    { value: "40%", label: "Accuracy Gains (RAG)" },
  ];

  const pillars = [
    {
      title: "Neural Retrieval",
      description: "Pioneering hybrid vector engines combining dense context with token-precise sparse indices.",
      icon: Database,
      glow: "cyan",
    },
    {
      title: "Preference Alignment",
      description: "Aligning deep network outputs using Direct Preference Optimization (DPO) and PEFT.",
      icon: Cpu,
      glow: "violet",
    },
    {
      title: "Agentic Systems",
      description: "Coordinating multi-agent message graphs with isolated testing sandboxes.",
      icon: BrainCircuit,
      glow: "emerald",
    },
  ];

  return (
    <section id="about" className="py-28 relative scroll-mt-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent-cyan mb-2">
            01 // BIOGRAPHY
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-ice font-light uppercase">
            About Me
          </h2>
          <div className="w-16 h-[1px] bg-accent-cyan mt-4 shadow-[0_0_8px_#06b6d4]" />
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Bio Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <h3 className="text-xl md:text-2xl text-brand-ice/90 font-light leading-snug">
              Designing intelligent pipelines that synthesize, retrieve, and align structured data.
            </h3>
            
            <p className="text-brand-ice/70 text-sm md:text-base leading-relaxed">
              {profile.bio} I study the behaviors of LLMs under long context lengths, researching ways to minimize hallucination through retrieval weighting schemas.
            </p>

            <p className="text-brand-ice/70 text-sm md:text-base leading-relaxed">
              My engineering work centers on building local developer environments using containerized graphs, making autonomous coding systems both safe and reproducible.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-serif text-2xl md:text-3xl text-accent-cyan font-light mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs tracking-wider uppercase text-brand-light/50">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Research Pillars Column */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={cardVariants}
                  className={`glass p-6 rounded-2xl flex gap-5 group transition-all duration-300 ${
                    pillar.glow === "cyan"
                      ? "hover:border-accent-cyan/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)]"
                      : pillar.glow === "violet"
                      ? "hover:border-accent-violet/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.08)]"
                      : "hover:border-accent-emerald/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.08)]"
                  }`}
                >
                  <div className={`p-3 rounded-xl bg-white/2 border border-white/5 h-fit ${
                    pillar.glow === "cyan" ? "text-accent-cyan" : pillar.glow === "violet" ? "text-accent-violet" : "text-accent-emerald"
                  }`}>
                    <Icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="text-brand-ice text-base font-semibold uppercase tracking-wider mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-brand-ice/65 text-xs md:text-sm leading-relaxed">
                      {pillar.description}
                    </p>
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