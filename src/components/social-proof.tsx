"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Flame, Check } from "lucide-react";

export function SocialProof() {
  const metrics = [
    {
      title: "Highlight Any Text",
      tagline: "Global compatibility",
      desc: "HighlightAI operates natively across blogs, documentation sites, research hubs, local HTML files, and code repositories.",
      icon: Sparkles,
      iconColor: "text-neutral-300 bg-white/5 border-white/10",
    },
    {
      title: "Understand Instantly",
      tagline: "Performance-focused",
      desc: "Processes simple syntax locally on-device and routes heavy prompts securely to large model clouds for sub-second responses.",
      icon: Flame,
      iconColor: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10",
    },
    {
      title: "Learn More Effectively",
      tagline: "Cognitive retention",
      desc: "Turn passive scrolling into active recall by transforming selections into flippable flashcard structures instantly.",
      icon: Check,
      iconColor: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10",
    },
  ];

  const testimonials = [
    {
      quote: "HighlightAI has completely replaced my constant tab-switching. When I hit complex syntax or unfamiliar frameworks, I select it and get a clear explanation right on the page.",
      author: "Alex Rivers",
      role: "Graduate CS Student",
      avatar: "AR",
    },
    {
      quote: "The flashcard generator makes technical reading active and productive. I save snippets during daily research and review them on my commutes. My retention has doubled.",
      author: "Elena Rostova",
      role: "Senior Frontend Engineer",
      avatar: "ER",
    },
  ];

  return (
    <section id="social-proof" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Comprehension Metrics
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Built for serious reading.
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            We focus on providing structural value. No gimmicks, no passive tracking.
          </p>
        </div>

        {/* 3 Columns Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2.5 rounded-lg border shrink-0 ${metric.iconColor}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest">
                      {metric.tagline}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#F3F4F6] mb-2">{metric.title}</h3>
                  <p className="text-xs text-[#B8BCC4] leading-relaxed">
                    {metric.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dense Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20] relative"
            >
              <p className="text-[#B8BCC4] text-xs md:text-sm leading-relaxed mb-6 italic">
                &ldquo;{test.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 flex items-center justify-center font-bold text-[10px] text-white">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F3F4F6]">{test.author}</h4>
                  <p className="text-[9px] text-neutral-500">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
