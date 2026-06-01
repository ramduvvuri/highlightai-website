"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface ScreenshotItem {
  src: string;
  title: string;
  desc: string;
  mockUrl: string;
}

export function Screenshots() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const images: ScreenshotItem[] = [
    {
      src: "/assets/screenshots/highlight-selection.png",
      title: "Highlight Selection Menu",
      desc: "Instant inline widget overlay showing context analysis triggers when you select text.",
      mockUrl: "nature.com/molecular-biology",
    },
    {
      src: "/assets/screenshots/explanation.png",
      title: "AI Explanation Sidebar",
      desc: "Structured breakdown of complex paragraphs, code symbols, or terminologies in-context.",
      mockUrl: "highlightai.app/sidebar/explanation",
    },
    {
      src: "/assets/screenshots/summary.png",
      title: "Smart Document Summary",
      desc: "Bulleted summarizer condensations showing vector tags, page context, and metadata.",
      mockUrl: "highlightai.app/sidebar/summaries",
    },
    {
      src: "/assets/screenshots/flashcards.png",
      title: "Saved Study Flashcards",
      desc: "Interactive question-and-answer flipping cards constructed automatically from highlights.",
      mockUrl: "highlightai.app/study-decks",
    },
    {
      src: "/assets/screenshots/popup.png",
      title: "Highlight Directory Index",
      desc: "Main browser popup interface showing history folders, collections, and study streaks.",
      mockUrl: "highlightai.app/popup/history",
    },
    {
      src: "/assets/screenshots/settings.png",
      title: "Settings Configuration",
      desc: "Configure local LLMs, cloud models, system instructions, and custom hotkey bindings.",
      mockUrl: "highlightai.app/popup/settings",
    },
  ];

  React.useEffect(() => {
    if (activeIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  const openLightbox = (idx: number) => {
    setActiveIdx(idx);
  };

  const closeLightbox = () => {
    setActiveIdx(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx + 1) % images.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="screenshots" className="py-28 relative bg-transparent border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left mb-20 space-y-3">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Visual Guide
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#F3F4F6] mt-2 mb-4 tracking-tight leading-none">
            Interface Details
          </h2>
          <p className="text-[#B8BCC4] text-sm md:text-base max-w-lg leading-relaxed">
            Real captures of the HighlightAI sidebar workspace, menus, configurations,
            and flashcard study components.
          </p>
        </div>

        {/* Dense Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={img.src}
              onClick={() => openLightbox(idx)}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] overflow-hidden bg-[#181B20] hover:bg-[#1F2329] hover:border-white/12 cursor-pointer transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image Frame packaged as high fidelity browser window */}
              <div className="flex flex-col w-full bg-[#101114]">
                <div className="bg-[#15171A] border-b border-[rgba(255,255,255,0.08)] px-4 py-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <span className="bg-[#0A0B10] border border-white/5 px-2.5 py-0.5 rounded text-[8px] text-neutral-500 max-w-[120px] truncate text-center font-mono ml-3">
                    {img.mockUrl}
                  </span>
                </div>
                <div className="relative aspect-[4/3] bg-zinc-950/80 overflow-hidden flex items-center justify-center">
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    className="object-contain p-4 group-hover:scale-[1.005] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 3}
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/10">
                      <Maximize2 className="w-4 h-4 text-white/80" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Meta details */}
              <div className="p-5 border-t border-[rgba(255,255,255,0.08)]">
                <h3 className="text-sm font-bold text-[#F3F4F6] mb-1 group-hover:text-[#B8BCC4] transition-colors duration-300">
                  {img.title}
                </h3>
                <p className="text-xs text-[#B8BCC4] leading-normal truncate">
                  {img.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#0A0B10]/95 flex flex-col items-center justify-center p-4 backdrop-blur-sm"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329] text-white/80 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={showPrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329] text-white/80 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={showNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329] text-white/80 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Image viewport */}
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[70vh] relative aspect-[16/10] bg-zinc-950 rounded-xl border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 shadow-2xl"
            >
              <Image
                src={images[activeIdx].src}
                alt={images[activeIdx].title}
                fill
                className="object-contain p-4"
                sizes="100vw"
              />
            </motion.div>

            {/* Lightbox details */}
            <div className="text-center mt-6 max-w-lg space-y-1">
              <h3 className="text-sm font-bold text-[#F3F4F6]">{images[activeIdx].title}</h3>
              <p className="text-xs text-[#B8BCC4]">{images[activeIdx].desc}</p>
              <span className="text-[9px] text-neutral-600 block pt-1">
                Item {activeIdx + 1} of {images.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
