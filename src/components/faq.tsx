"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "How does HighlightAI work?",
      a: "Once installed, select any text on any webpage. A small floating trigger button appears. Clicking it launches the sidebar extension. HighlightAI reads the highlighted text along with the surrounding page context, routes it to the selected AI model, and renders structured explanations, summaries, or flashcards instantly without breaking your reading flow.",
    },
    {
      q: "What AI models are supported?",
      a: "HighlightAI uses a hybrid local + cloud system. By default, it supports local processing on your machine using lightweight LLMs (like Llama 3 or Phi-3 via browser standards) for basic explanations. For complex reasoning, it routes requests to state-of-the-art cloud engines such as Gemini, Anthropic Claude, and OpenAI GPT-4o.",
    },
    {
      q: "Is my highlighted data stored or sold?",
      a: "Absolutely not. We prioritize user privacy. Your highlighted text is sent via TLS 1.3 encryption to the LLM processor and is immediately discarded. We do not sell user data, maintain browsing logs, or use your insights to train AI models. You have total control over what you highlight.",
    },
    {
      q: "Is it free to use?",
      a: "Yes! HighlightAI offers a generous free tier that includes local AI processing, basic summaries, and flashcard creation. For users who need advanced cloud reasoning, custom API routing, and cloud sync across devices, we offer a premium subscription.",
    },
  ];

  return (
    <section id="faq" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Common Inquiries
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Frequently Asked Questions
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            Quick breakdowns regarding data security, model routing, and extension billing.
          </p>
        </div>

        {/* Minimal Accordion Wrap */}
        <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#181B20] p-6 md:p-8">
          <Accordion className="w-full space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border border-[rgba(255,255,255,0.08)] rounded-lg px-5 py-1.5 bg-[#101114] hover:bg-[#15171A] transition-all duration-300"
              >
                <AccordionTrigger className="text-sm font-bold text-neutral-200 hover:text-white hover:no-underline transition-colors w-full cursor-pointer">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-neutral-400 leading-relaxed mt-2 pt-2 border-t border-[rgba(255,255,255,0.08)]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}
