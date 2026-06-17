"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Power, Terminal, Cpu, Shield, Database, Check } from "lucide-react";

interface IntroScreenProps {
  onComplete: () => void;
}

const TERMINAL_LOGS = [
  "Initializing Aan Rajput core portfolio repository...",
  "Loading neural retriever configurations...",
  "Connecting to secure domain vectors at RAG_NODE_01...",
  "Loading projects: [RetrievaLink RAG, AgentMatrix, FineTuneLab]...",
  "Running semantic indexing across personal experience nodes...",
  "Configuring vector databases and model weights...",
  "Injecting layout style tokens & glassmorphic containers...",
  "Compiling page elements and interactive chatbot layers...",
  "Decryption complete. System ready.",
];

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [isOnline, setIsOnline] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [currentLineText, setCurrentLineText] = useState("");
  const [logIndex, setLogIndex] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Trigger terminal once online is clicked
  const handleToggle = () => {
    if (isOnline) return;
    setIsOnline(true);
    // Wait for toggle animation to finish before showing terminal
    setTimeout(() => {
      setShowTerminal(true);
    }, 700);
  };

  // Typing effect loop
  useEffect(() => {
    if (!showTerminal) return;

    if (logIndex < TERMINAL_LOGS.length) {
      const fullText = TERMINAL_LOGS[logIndex];
      let charIndex = 0;
      setCurrentLineText("");

      const interval = setInterval(() => {
        setCurrentLineText((prev) => prev + fullText[charIndex]);
        charIndex++;

        if (charIndex >= fullText.length) {
          clearInterval(interval);
          // Add completed line to visible list
          setVisibleLogs((prev) => [...prev, fullText]);
          setCurrentLineText("");
          setLogIndex((prev) => prev + 1);
        }
      }, 15); // Fast typing speed

      return () => clearInterval(interval);
    } else {
      // All logs done, transition to portfolio page after a brief pause
      const timeout = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, [showTerminal, logIndex]);

  // Scroll terminal to bottom as logs append
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleLogs, currentLineText]);

  return (
    <div className="fixed inset-0 z-[9999] bg-bg-dark flex items-center justify-center overflow-hidden font-sans selection:bg-accent-cyan/30">
      {/* Background Glows */}
      <div className="glow-blob w-[500px] h-[500px] bg-accent-cyan/5 -top-20 -left-20 animate-pulse-slow" />
      <div className="glow-blob w-[400px] h-[400px] bg-accent-violet/5 -bottom-20 -right-20 animate-pulse-slow" />

      <AnimatePresence mode="wait">
        {!showTerminal ? (
          <motion.div
            key="toggle-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex flex-col items-center max-w-md px-6 text-center z-10"
          >
            {/* System Title */}
            <motion.h1
              className="font-serif text-3xl md:text-4xl text-brand-ice tracking-[0.2em] uppercase font-light mb-2"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              System Terminal
            </motion.h1>
            <p className="text-brand-light/60 text-xs tracking-widest uppercase mb-16">
              AAN.RAJPUT.DEV_V2.0
            </p>

            {/* Glowing System Toggle Base */}
            <div className="relative p-8 rounded-3xl glass border border-white/5 shadow-2xl flex flex-col items-center mb-8 w-80">
              <div className="flex items-center gap-2 mb-6">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isOnline
                      ? "bg-accent-emerald shadow-[0_0_10px_#10b981]"
                      : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)] animate-pulse"
                  }`}
                />
                <span className="text-xs uppercase tracking-widest text-brand-ice font-semibold">
                  {isOnline ? "PORTAL INTERFACING..." : "SYSTEM OFFLINE"}
                </span>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={handleToggle}
                disabled={isOnline}
                className={`relative w-44 h-20 rounded-full border p-1 cursor-pointer transition-all duration-500 ${
                  isOnline
                    ? "border-accent-cyan/40 bg-accent-cyan/5 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                    : "border-white/10 bg-white/2 hover:border-brand-light/30 hover:bg-brand-light/5"
                }`}
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`w-18 h-18 rounded-full flex items-center justify-center ${
                    isOnline
                      ? "bg-accent-cyan text-bg-dark shadow-[0_0_20px_#06b6d4]"
                      : "bg-white/10 text-brand-light"
                  }`}
                >
                  <Power
                    className={`w-8 h-8 transition-transform duration-300 ${
                      isOnline ? "rotate-90 scale-110" : "hover:scale-105"
                    }`}
                  />
                </motion.div>
              </button>

              <span className="text-[10px] uppercase text-brand-light/50 tracking-widest mt-6">
                {isOnline ? "Booting retrieval array..." : "Flick power switch to activate"}
              </span>
            </div>
          </motion.div>
        ) : (
          /* Terminal Log Boot Screen */
          <motion.div
            key="terminal-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full max-w-4xl max-h-[600px] md:h-[500px] mx-4 rounded-xl border border-accent-cyan/25 terminal-screen flex flex-col font-mono text-accent-cyan text-sm p-6 md:p-8 z-10"
          >
            {/* Scanline Effect Overlay */}
            <div className="absolute inset-0 bg-accent-cyan/1 opacity-1 animate-flicker pointer-events-none z-20" />
            <div className="absolute top-0 left-0 w-full h-[5px] bg-accent-cyan/10 blur-[1px] animate-scanline pointer-events-none z-20" />

            {/* Terminal Header */}
            <div className="flex justify-between items-center border-b border-accent-cyan/20 pb-4 mb-4 select-none">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider text-brand-ice font-semibold">
                  AAN://BOOT_LOADER.SH
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
            </div>

            {/* Terminal Console Output */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-none scroll-smooth">
              {visibleLogs.map((log, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-accent-emerald font-semibold select-none flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    [OK]
                  </span>
                  <span className="text-brand-ice/90 leading-relaxed">{log}</span>
                </div>
              ))}

              {/* Line currently being typed */}
              {logIndex < TERMINAL_LOGS.length && (
                <div className="flex items-start gap-3">
                  <span className="text-accent-cyan font-bold select-none animate-pulse">
                    &gt;&gt;
                  </span>
                  <span className="text-accent-cyan leading-relaxed">
                    {currentLineText}
                    <span className="w-1.5 h-4 bg-accent-cyan inline-block ml-1 animate-blink align-middle" />
                  </span>
                </div>
              )}

              {/* Finished loading status */}
              {logIndex === TERMINAL_LOGS.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-6 text-center select-none"
                >
                  <div className="p-3 bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald rounded-full mb-3 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    <Shield className="w-8 h-8" />
                  </div>
                  <span className="text-accent-emerald font-bold tracking-widest text-xs uppercase animate-pulse">
                    MEM MATRIX DECRYPTED - REDIRECTING ENTRANCE
                  </span>
                </motion.div>
              )}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Footer */}
            <div className="flex justify-between items-center border-t border-accent-cyan/15 pt-4 mt-4 text-[10px] text-brand-light/40 select-none font-sans">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" /> NLP_RETRIEVAL: ENGAGED
                </span>
                <span className="flex items-center gap-1">
                  <Database className="w-3.5 h-3.5" /> KNOWLEDGE: MOUNTED
                </span>
              </div>
              <button
                onClick={onComplete}
                className="hover:text-accent-cyan border border-brand-light/10 hover:border-accent-cyan/35 px-3 py-1 rounded transition-all duration-300"
              >
                SKIP INTRO_
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}