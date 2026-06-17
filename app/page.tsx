"use client";

import { useState, useEffect } from "react";
import Lenis from "lenis";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Contact from "@/components/Contact";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import IntroScreen from "@/components/IntroScreen";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Only run when intro screen is gone, to prevent scrolling during intro
    if (showIntro) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [showIntro]);

  return (
    <>
      {showIntro && (
        <IntroScreen onComplete={() => setShowIntro(false)} />
      )}

      {/* Main Content Layout */}
      <div
        className={`transition-all duration-1000 ease-out dot-matrix relative min-h-screen ${
          showIntro
            ? "blur-2xl opacity-0 pointer-events-none scale-95"
            : "blur-0 opacity-100 scale-100"
        }`}
      >
        {/* Ambient background glows */}
        <div className="glow-blob w-[600px] h-[600px] bg-accent-cyan/5 top-[-10%] right-[-10%] animate-pulse-slow" />
        <div className="glow-blob w-[500px] h-[500px] bg-accent-violet/5 top-[30%] left-[-10%] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="glow-blob w-[600px] h-[600px] bg-accent-blue/5 bottom-[10%] right-[-5%] animate-pulse-slow" style={{ animationDelay: "4s" }} />

        {/* Global Components */}
        <Navbar />
        
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Research />
          <Contact />
        </main>

        <Footer />
        <Chatbot />
      </div>
    </>
  );
}