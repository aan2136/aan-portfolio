"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Brain, Cpu, MessageSquareText } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  // Letters splitter helper for the massive headers
  const animatedTitle = (text: string) => {
    return text.split("").map((char, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: index * 0.05 + 0.5,
          ease: [0.2, 0.65, 0.3, 0.9],
        }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ));
  };

  const handleAskAIClick = () => {
    // Open chat event trigger
    const chatBtn = document.getElementById("chatbot-toggle-button");
    if (chatBtn) {
      chatBtn.click();
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden select-none">
      {/* Decorative cybernetic lines */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/25 to-transparent" />
      <div className="absolute top-[40%] right-[15%] w-80 h-80 rounded-full border border-accent-cyan/10 pointer-events-none animate-pulse-slow" style={{ animationDuration: "8s" }} />
      <div className="absolute top-[38%] right-[14%] w-88 h-88 rounded-full border border-dashed border-accent-violet/10 pointer-events-none animate-pulse-slow" style={{ animationDuration: "12s" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          {/* Subheader Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-accent-cyan/20 text-xs text-accent-cyan tracking-wider font-semibold uppercase mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "4s" }} />
            <span>{profile.title}</span>
          </motion.div>

          {/* Large Serif Title */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-light leading-none text-brand-ice uppercase tracking-tight mb-8"
          >
            {animatedTitle("AAN")}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-ice via-brand-light to-accent-cyan">
              {animatedTitle("RAJPUT")}
            </span>
          </motion.h1>

          {/* Subheading Narrative */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-brand-ice/75 text-sm sm:text-base md:text-lg leading-relaxed mb-10"
          >
            {profile.subTitle}. Exploring how machines retrieve, reason over, and synthesize semantic knowledge structures.
          </motion.p>

          {/* Interactive Floating Tech Tags */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 mb-12"
          >
            {[
              { text: "RAG Archs", icon: Brain },
              { text: "LLM Fine-Tuning", icon: Cpu },
              { text: "Semantic Search", icon: Sparkles }
            ].map((tag, i) => (
              <span
                key={i}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/2 border border-white/5 text-xs text-brand-ice/80 uppercase font-mono"
              >
                <tag.icon className="w-3.5 h-3.5 text-accent-violet" />
                {tag.text}
              </span>
            ))}
          </motion.div>

          {/* Call to Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="relative overflow-hidden px-8 py-4 rounded-full bg-accent-cyan text-bg-dark font-bold text-sm tracking-wider uppercase text-center shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] transition-all duration-300 group"
            >
              <span className="relative z-10">Explore Work</span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </a>

            <button
              onClick={handleAskAIClick}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-brand-light/30 text-brand-ice font-bold text-sm tracking-wider uppercase bg-white/2 hover:bg-white/5 hover:border-brand-light transition-all duration-300"
            >
              <MessageSquareText className="w-4 h-4 text-accent-cyan" />
              <span>Ask Aan AI</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Down arrow indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce pointer-events-none select-none text-brand-light/40 flex flex-col items-center gap-1">
        <span className="text-[9px] uppercase tracking-[0.25em]">Scroll Down</span>
        <ArrowDown className="w-4 h-4" />
      </div>
    </section>
  );
}