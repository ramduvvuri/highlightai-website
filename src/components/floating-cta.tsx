"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 80, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md animate-in fade-in"
        >
          {/* Refined Dark Charcoal Pill */}
          <div className="bg-[#181B20]/90 backdrop-blur-md px-5 py-3 rounded-xl flex items-center justify-between gap-4 shadow-2xl border border-[rgba(255,255,255,0.08)]">
            {/* Branding details */}
            <div className="flex items-center gap-2">
              <div className="w-5.5 h-5.5 rounded bg-gradient-to-tr from-neutral-700 to-neutral-500 border border-white/10 flex items-center justify-center font-bold text-[10px] text-white">
                H
              </div>
              <span className="font-bold text-[11px] text-neutral-300">HighlightAI</span>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <a
                href="#"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "bg-white hover:bg-neutral-200 text-black font-semibold rounded-lg text-[10px] py-4 px-3 flex items-center gap-1 cursor-pointer"
                )}
              >
                <span className="w-3.5 h-3.5 flex items-center justify-center bg-blue-500/10 text-blue-600 rounded font-bold text-[8px]">
                  e
                </span>
                <span>Edge</span>
                <ArrowRight className="w-2.5 h-2.5 text-neutral-500" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
