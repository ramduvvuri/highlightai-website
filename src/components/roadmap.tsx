"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

export function Roadmap() {
  const completed = [
    { title: "AI Explanations", desc: "Instantly parse and clarify complex sentences in-context." },
    { title: "Smart Summaries", desc: "Condense long-form research and document selections into clean bullet lists." },
    { title: "Flashcard Generation", desc: "Auto-construct flippable QA study cards during daily reading." },
    { title: "Semantic Recall", desc: "Vector search capabilities allowing conceptual queries over highlight history." },
    { title: "Hybrid Local + Cloud AI", desc: "Route requests dynamically between local devices and secure cloud models." },
  ];

  const comingSoon = [
    { title: "PDF Learning Hub", desc: "Upload and highlight textbooks or research papers directly inside browser tabs." },
    { title: "YouTube Transcript Analysis", desc: "Highlight sections of video transcript overlays for instant summaries." },
    { title: "Personal Knowledge Base", desc: "A clean dashboard workspace to filter and manage saved flashcards and collections." },
    { title: "Multi-Model Routing", desc: "Select custom configurations for OpenAI, Anthropic, Gemini, or local models." },
    { title: "Cross-Device Sync", desc: "Synchronize study metrics and flashcard decks to your mobile devices." },
    { title: "Study Collections", desc: "Shareable highlight packages and notes folders for collaborative research." },
  ];

  return (
    <section id="roadmap" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Future Pipeline
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Product Roadmap
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            Where HighlightAI stands, and what we are actively building to support your reading.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Released Column */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20]"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold text-white tracking-tight">Released Features</h3>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[8px] font-bold border border-emerald-500/20 uppercase tracking-wider">
                v1.0 Ready
              </span>
            </div>

            <ul className="space-y-6">
              {completed.map((item) => (
                <li key={item.title} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-200">{item.title}</h4>
                    <p className="text-[11px] text-[#B8BCC4] mt-1 leading-normal">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Coming Soon Column */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20]"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold text-white tracking-tight">Under Development</h3>
              <span className="px-2 py-0.5 rounded bg-white/5 text-neutral-300 text-[8px] font-bold border border-white/10 uppercase tracking-wider animate-pulse">
                Up Next
              </span>
            </div>

            <ul className="space-y-6">
              {comingSoon.map((item) => (
                <li key={item.title} className="flex gap-4 items-start">
                  <Circle className="w-4.5 h-4.5 text-neutral-400 shrink-0 mt-0.5 opacity-60" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-200">{item.title}</h4>
                    <p className="text-[11px] text-[#B8BCC4] mt-1 leading-normal">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
