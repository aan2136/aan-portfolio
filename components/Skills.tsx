"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="skills" className="py-28 relative scroll-mt-12 select-none bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent-violet mb-2">
            02 // CAPABILITIES
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-ice font-light uppercase">
            Skills Matrix
          </h2>
          <div className="w-16 h-[1px] bg-accent-violet mt-4 shadow-[0_0_8px_#8b5cf6]" />
        </div>

        {/* Skill Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-16"
        >
          {skills.map((category) => (
            <div key={category.category} className="space-y-6">
              {/* Category Title */}
              <h3 className="text-sm font-mono uppercase tracking-widest text-brand-light/60 flex items-center gap-3">
                <span>{category.category}</span>
                <span className="flex-1 h-[1px] bg-white/5" />
              </h3>

              {/* Grid of Skill Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="glass p-6 rounded-2xl hover:border-accent-violet/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.05)] transition-all duration-300"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-brand-ice font-semibold tracking-wide text-sm md:text-base">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-accent-violet">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Glowing Progress Bar */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-accent-violet to-accent-blue rounded-full"
                      />
                    </div>

                    {/* Skill Description */}
                    <p className="text-brand-ice/60 text-xs md:text-sm leading-relaxed">
                      {skill.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
