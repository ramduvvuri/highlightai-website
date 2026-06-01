"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, EyeOff, Lock } from "lucide-react";

export function PrivacySection() {
  const securityCards = [
    {
      title: "Secure TLS 1.3 Processing",
      desc: "All highlights sent to cloud models are transferred securely and anonymized. HighlightAI does not log or persist raw highlights unless you pin them.",
      icon: Lock,
      color: "text-neutral-300 bg-white/5 border-white/10",
    },
    {
      title: "No Data Selling or Advertising",
      desc: "Our business model relies entirely on voluntary premium plans. We never track your browsing behavior, sell datasets, or train public models on your notes.",
      icon: EyeOff,
      color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10",
    },
    {
      title: "Local Client Sandbox Isolation",
      desc: "The extension runs strictly inside the browser sandbox, operating under rigid user safety rules and local storage restrictions.",
      icon: ShieldCheck,
      color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10",
    },
  ];

  return (
    <section id="privacy" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              Data Governance
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] tracking-tight leading-tight">
              Privacy-first architecture.
            </h2>
            <p className="text-[#B8BCC4] text-sm leading-relaxed">
              Extensions require direct permission layouts to read webpage elements, which is why absolute transparency is our core standard. HighlightAI is built to parse only what you ask it to parse—no passive tracking, no logging.
            </p>
            <div className="text-[9px] text-[#B8BCC4] border-t border-white/5 pt-6 leading-normal">
              Built to fully comply with Google Chrome Web Store and Microsoft Edge developer policies for user data security.
            </div>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-7 space-y-4">
            {securityCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20] flex gap-5 items-start"
                >
                  <div className={`p-2.5 rounded-lg border shrink-0 ${card.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F3F4F6] mb-1">{card.title}</h3>
                    <p className="text-xs text-[#B8BCC4] leading-relaxed">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
