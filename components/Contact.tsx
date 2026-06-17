"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("sending");
    
    // Simulate API delivery
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      
      // Reset after a few seconds
      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-28 relative scroll-mt-12 select-none bg-white/[0.005]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent-violet mb-2">
            05 // COLLABORATIONS
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-ice font-light uppercase">
            Get In Touch
          </h2>
          <div className="w-16 h-[1px] bg-accent-violet mt-4 shadow-[0_0_8px_#8b5cf6]" />
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information & Links Side */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-serif text-2xl md:text-3xl text-brand-ice font-light leading-snug">
              Let&apos;s build next-generation language tools together.
            </h3>
            
            <p className="text-brand-ice/70 text-sm md:text-base leading-relaxed">
              Whether you want to discuss sparse retriever structures, multi-agent frameworks, or job opportunities, drop me a line.
            </p>

            <div className="space-y-4 font-mono">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-xs md:text-sm text-brand-light/80 hover:text-accent-cyan transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-cyan" />
                <span>{profile.email}</span>
              </a>
              <div className="flex items-center gap-4 pt-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-white/2 border border-white/5 text-brand-ice/85 hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
                  title="GitHub Profile"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-white/2 border border-white/5 text-brand-ice/85 hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
                  title="LinkedIn Profile"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 relative">
            <form
              onSubmit={handleSubmit}
              className="glass p-6 md:p-8 rounded-3xl border border-white/5 space-y-6 relative overflow-hidden"
            >
              {/* Dynamic Status Overlay */}
              <AnimatePresence>
                {status === "sending" && (
                  <div className="absolute inset-0 bg-bg-dark/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-30">
                    <div className="w-10 h-10 rounded-full border-2 border-accent-cyan/20 border-t-accent-cyan animate-spin" />
                    <span className="text-xs uppercase font-mono tracking-widest text-accent-cyan">
                      Routing data packet...
                    </span>
                  </div>
                )}

                {status === "success" && (
                  <div className="absolute inset-0 bg-bg-dark/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-30 px-6 text-center">
                    <CheckCircle2 className="w-12 h-12 text-accent-emerald animate-pulse" />
                    <h4 className="text-accent-emerald font-bold tracking-widest text-sm uppercase">
                      MESSAGE TRANSMITTED SECURELY
                    </h4>
                    <p className="text-brand-ice/65 text-xs">
                      Thanks for reaching out! Aan&apos;s digital proxy has logged this query.
                    </p>
                  </div>
                )}
              </AnimatePresence>

              {/* Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="form-name" className="text-[10px] font-mono uppercase tracking-widest text-brand-light/50">
                    Identifier // Name
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full text-sm bg-white/2 border border-white/5 focus:border-accent-cyan/45 focus:outline-none rounded-xl px-4 py-3 text-brand-ice"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="form-email" className="text-[10px] font-mono uppercase tracking-widest text-brand-light/50">
                    Routing // Email Address
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full text-sm bg-white/2 border border-white/5 focus:border-accent-cyan/45 focus:outline-none rounded-xl px-4 py-3 text-brand-ice"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="form-msg" className="text-[10px] font-mono uppercase tracking-widest text-brand-light/50">
                  Payload // Message Content
                </label>
                <textarea
                  id="form-msg"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Enter your message details..."
                  className="w-full text-sm bg-white/2 border border-white/5 focus:border-accent-cyan/45 focus:outline-none rounded-xl px-4 py-3 text-brand-ice resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-accent-cyan text-bg-dark font-bold text-xs tracking-widest uppercase hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Transmit Signal</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}