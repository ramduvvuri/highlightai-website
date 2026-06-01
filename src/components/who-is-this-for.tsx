"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Code, Microscope, CheckCircle2 } from "lucide-react";

export function WhoIsThisFor() {
  const cards = [
    {
      title: "Students",
      subtitle: "Study Smarter, Learn Faster",
      icon: GraduationCap,
      color: "bg-[#181B20] border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329]",
      iconColor: "text-neutral-300 bg-white/5 border-white/10",
      benefits: [
        "Learn core concepts in simple terms instantly",
        "Generate active recall study flashcards on the fly",
        "Export cards directly to study tools like Anki and Notion",
      ],
    },
    {
      title: "Developers",
      subtitle: "Understand Libraries & Documentation",
      icon: Code,
      color: "bg-[#181B20] border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329]",
      iconColor: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10",
      benefits: [
        "Read API documentation and external libraries efficiently",
        "Translate or explain complex code fragments in-context",
        "Summarize technical articles, guides, and README files",
      ],
    },
    {
      title: "Researchers",
      subtitle: "Synthesize Papers & Claims",
      icon: Microscope,
      color: "bg-[#181B20] border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329]",
      iconColor: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10",
      benefits: [
        "Parse dense academic papers and journal articles faster",
        "Extract core insights, claims, and methodologies",
        "Synthesize cross-document links in your database",
      ],
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section id="who-is-it-for" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Audience Focus
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Who is HighlightAI for?
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            A serious productivity extension designed to streamline reading workflows
            for information workers, builders, and scholars.
          </p>
        </div>

        {/* 3 Columns Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={cardVariants}
                className={`rounded-xl border p-8 flex flex-col justify-between transition-all duration-300 ${card.color}`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-2.5 rounded-lg border shrink-0 ${card.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#F3F4F6] tracking-tight">{card.title}</h3>
                      <p className="text-[9px] text-[#B8BCC4] font-semibold uppercase tracking-wider">{card.subtitle}</p>
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {card.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-xs text-[#B8BCC4]">
                        <CheckCircle2 className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
