"use client";

import React from "react";
import { motion } from "framer-motion";
import { MousePointer, Layout, Lightbulb } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Highlight Any Text",
      desc: "Select a paragraph, sentence, or complex word on any webpage in your browser.",
      icon: MousePointer,
    },
    {
      num: "02",
      title: "Open HighlightAI Sidebar",
      desc: "Click the floating overlay trigger or press the custom keyboard hotkey combo.",
      icon: Layout,
    },
    {
      num: "03",
      title: "Get AI Insights Instantly",
      desc: "Read generated definitions, summarize documents, or create study flashcards on the spot.",
      icon: Lightbulb,
    },
  ];

  return (
    <section id="how-it-works" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Workflow Logic
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Seamless Workflow Integration
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            HighlightAI overlays natively inside your reading. No copy-pasting required.
          </p>
        </div>

        {/* Dense Steps Horizontal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-4 items-start p-6 rounded-xl bg-[#181B20] border border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329] transition-all duration-300"
              >
                {/* Index block */}
                <div className="w-9 h-9 rounded bg-[#101114] border border-[rgba(255,255,255,0.08)] flex items-center justify-center font-mono font-bold text-xs text-neutral-300 shrink-0">
                  {step.num}
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#F3F4F6] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#B8BCC4] leading-relaxed">
                    {step.desc}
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
