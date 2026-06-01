"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Brain, Clock, Bookmark } from "lucide-react";

interface ProductShowcaseItem {
  badge: string;
  title: string;
  description: string;
  src: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  mockUrl: string;
}

export function Features() {
  const showcases: ProductShowcaseItem[] = [
    {
      badge: "01 / READ BETTER",
      title: "AI-Powered Explanations",
      description:
        "Translate dense vocabulary, mathematical notations, coding fragments, or foreign phrases instantly. Highlight any block of text, and HighlightAI will provide a structured definition written at your preferred difficulty level.",
      src: "/assets/screenshots/explanation.png",
      icon: Sparkles,
      iconColor: "text-neutral-300 bg-white/5 border-white/10",
      mockUrl: "nature.com/molecular-biology",
    },
    {
      badge: "02 / RETEND KNOWLEDGE",
      title: "Active-Recall Flashcards",
      description:
        "Boost long-term retention with automated flashcard creation. HighlightAI structures key questions and answers directly from highlighted sections, generating ready-to-test decks that integrate smoothly with your daily study workflow.",
      src: "/assets/screenshots/flashcards.png",
      icon: Brain,
      iconColor: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10",
      mockUrl: "highlightai.app/study-decks",
    },
    {
      badge: "03 / RETRIEVE IDEAS",
      title: "Semantic History Recall",
      description:
        "Retrieve articles and concepts using natural, conceptual prompts instead of relying on exact word matching. Every selection is indexed into a secure local vector index, letting you query your reading history conversationally.",
      src: "/assets/screenshots/summary.png",
      icon: Clock,
      iconColor: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10",
      mockUrl: "highlightai.app/semantic-history",
    },
    {
      badge: "04 / ORGANIZE RESEACH",
      title: "Pinned Study Collections",
      description:
        "Group your conceptual highlights into structured topics. Filter history lists, export clean citations directly to Notion or markdown format, and keep your personal knowledge database organized and accessible.",
      src: "/assets/screenshots/popup.png",
      icon: Bookmark,
      iconColor: "text-amber-400 bg-amber-500/5 border-amber-500/10",
      mockUrl: "highlightai.app/collections",
    },
  ];

  return (
    <section id="features" className="py-32 relative bg-[#0A0A0B] border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-xl mb-28 text-left space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Product Modules
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Deep focus features.
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base leading-relaxed">
            HighlightAI is built for reading efficiency. We design features to help you
            absorb complex documents without context switching.
          </p>
        </div>

        {/* Alternate Showcase Rows */}
        <div className="space-y-36">
          {showcases.map((showcase, idx) => {
            const Icon = showcase.icon;
            const isOdd = idx % 2 !== 0;

            return (
              <motion.div
                key={showcase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isOdd ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* High Fidelity Browser Mockup Container */}
                <div
                  className={`lg:col-span-7 rounded-2xl bg-[#101114] border border-[rgba(255,255,255,0.08)] overflow-hidden shadow-2xl relative group ${
                    isOdd ? "lg:order-last" : ""
                  }`}
                >
                  {/* Mockup Title bar */}
                  <div className="bg-[#15171A] border-bottom border-[rgba(255,255,255,0.08)] px-5 py-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                    </div>
                    <div className="bg-[#0A0A0B] border border-white/5 px-3 py-0.5 rounded text-[9px] text-neutral-500 max-w-[180px] mx-auto truncate text-center font-mono">
                      {showcase.mockUrl}
                    </div>
                  </div>

                  {/* Mockup Body with reflection */}
                  <div className="aspect-[16/10] relative w-full bg-[#0A0A0B] p-4 flex items-center justify-center border-t border-[rgba(255,255,255,0.08)]">
                    <Image
                      src={showcase.src}
                      alt={showcase.title}
                      fill
                      className="object-contain p-2 opacity-95 group-hover:scale-[1.005] transition-transform duration-500"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    {/* Subtle Reflection Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/1 to-transparent opacity-20 pointer-events-none" />
                  </div>
                </div>

                {/* Text Panel */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border shrink-0 ${showcase.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                      {showcase.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#F3F4F6] tracking-tight">
                    {showcase.title}
                  </h3>

                  <p className="text-[#B8BCC4] text-sm leading-relaxed">
                    {showcase.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
