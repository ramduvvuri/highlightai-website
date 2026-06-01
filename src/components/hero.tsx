"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  // Animation settings for the 3D layered composition
  const hoverVariants: Variants = {
    hover: {
      rotateY: -8,
      rotateX: 6,
      scale: 1.01,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const card1Variants: Variants = {
    hover: {
      z: 40,
      x: 10,
      y: -10,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const card2Variants: Variants = {
    hover: {
      z: 80,
      x: -15,
      y: 15,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const card3Variants: Variants = {
    hover: {
      z: 60,
      x: 20,
      y: 20,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-16 overflow-hidden bg-transparent"
    >
      {/* Ambient AI Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Glow 1: Muted Violet behind Hero text */}
        <div className="absolute top-[10%] left-[-15%] w-[450px] h-[450px] rounded-full bg-violet-600/10 blur-[130px] animate-float-slow" />
        {/* Glow 2: Deep Blue/Indigo behind Mockups */}
        <div className="absolute top-[20%] right-[-10%] w-[550px] h-[550px] rounded-full bg-blue-600/12 blur-[150px] animate-float-reverse" />
      </div>

      {/* Grid Mesh Backdrop */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Clean Product Statement */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-[10px] font-bold text-[#B8BCC4] uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              HighlightAI v1.0
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F3F4F6] leading-[1.15]">
              Understand anything <br />you highlight.
            </h1>

            <p className="text-[#B8BCC4] text-sm md:text-base leading-relaxed max-w-sm">
              Highlight text on any website and instantly get explanations, summaries,
              flashcards, and semantic recall. A premium local-first assistant built for your browser.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href="#"
                className={cn(
                  buttonVariants({ variant: "default", size: "default" }),
                  "bg-[#F3F4F6] hover:bg-[#B8BCC4] text-[#0A0A0B] font-semibold px-6 py-5 rounded-lg transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 group cursor-pointer"
                )}
              >
                <span className="w-4 h-4 flex items-center justify-center bg-blue-500/10 text-blue-600 rounded font-bold text-[10px] group-hover:scale-110 transition-transform">
                  e
                </span>
                <span>Add to Edge</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Layered Perspective Composition */}
          <div className="lg:col-span-7 w-full flex items-center justify-center">
            <motion.div
              initial={{ rotateY: -12, rotateX: 8, scale: 0.98 }}
              whileHover="hover"
              variants={hoverVariants}
              className="relative w-full max-w-[550px] aspect-[16/11] perspective-1000 cursor-pointer"
            >
              
              {/* Back Element: Base Mock Web Page (Highlight Selection) */}
              <div className="absolute inset-0 w-full h-full mockup-window shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_50px_rgba(139,92,246,0.03)]">
                <div className="mockup-header">
                  <span className="mockup-dot" />
                  <span className="mockup-dot" />
                  <span className="mockup-dot" />
                  <span className="bg-[#181B20] border border-white/5 px-4 py-0.5 rounded text-[8px] text-neutral-500 max-w-[120px] truncate text-center font-mono ml-4">
                    wikipedia.org/wiki/physics
                  </span>
                </div>
                <div className="relative w-full h-full bg-[#0A0A0B] p-4">
                  <Image
                    src="/assets/screenshots/highlight-selection.png"
                    alt="Highlight selection webpage interface"
                    fill
                    className="object-cover opacity-80"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              </div>

              {/* Middle Layer Left: AI Explanation Card */}
              <motion.div
                variants={card1Variants}
                className="absolute top-[10%] -left-[12%] w-[55%] aspect-[1.1] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#101114]/95 shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(139,92,246,0.04)] p-1 overflow-hidden"
              >
                <div className="w-full h-full relative rounded-lg overflow-hidden bg-zinc-950">
                  <Image
                    src="/assets/screenshots/explanation.png"
                    alt="AI explanation sidebar interface mockup"
                    fill
                    className="object-cover"
                    sizes="30vw"
                  />
                </div>
              </motion.div>

              {/* Front Layer Right: Saved Study Flashcards */}
              <motion.div
                variants={card2Variants}
                className="absolute -bottom-[6%] -right-[6%] w-[48%] aspect-[1.2] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#15171A]/95 shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(6,182,212,0.05)] p-1 overflow-hidden"
              >
                <div className="w-full h-full relative rounded-lg overflow-hidden bg-zinc-950">
                  <Image
                    src="/assets/screenshots/flashcards.png"
                    alt="Saved study flashcards deck interface mockup"
                    fill
                    className="object-cover"
                    sizes="30vw"
                  />
                </div>
              </motion.div>

              {/* Floating Bottom Left: Settings Page mini configuration */}
              <motion.div
                variants={card3Variants}
                className="absolute -bottom-[8%] left-[8%] w-[40%] aspect-[1.3] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20]/95 shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(139,92,246,0.04)] p-1 overflow-hidden"
              >
                <div className="w-full h-full relative rounded-lg overflow-hidden bg-zinc-950">
                  <Image
                    src="/assets/screenshots/settings.png"
                    alt="HighlightAI settings configuration panel mockup"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
