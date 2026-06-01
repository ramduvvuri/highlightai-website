"use client";

import React from "react";
import { GithubIcon, LinkedinIcon } from "./brand-icons";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#0A0A0B] py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Logo & Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-gradient-to-tr from-neutral-700 to-neutral-500 border border-white/10 flex items-center justify-center font-bold text-xs text-white">
                H
              </div>
              <span className="font-bold text-base text-white">
                Highlight<span className="text-[#B8BCC4]">AI</span>
              </span>
            </div>
            <p className="text-[#B8BCC4] text-xs max-w-xs leading-relaxed font-sans">
              Understand anything you highlight. Get in-context explanations, summaries,
              flashcards, and vector history queries on any webpage.
            </p>
          </div>

          {/* Quick Legal links */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">
              Legal Info
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://highlightai.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://highlightai.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Links & connections */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              <a
                href="https://github.com/ramduvvuri"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#1F2329] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/ramtej-duvvuri"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[#1F2329] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[10px] text-neutral-500">
              Source code available on GitHub. Open source contributions welcomed.
            </p>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-[rgba(255,255,255,0.08)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-neutral-600">
            &copy; {new Date().getFullYear()} HighlightAI. All rights reserved.
          </div>

          {/* Developer credential */}
          <div className="text-[10px] text-[#B8BCC4] bg-[#181B20] border border-[rgba(255,255,255,0.08)] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5">
            <span>
              Created by <span className="font-bold text-neutral-200">Ram Tej Duvvuri</span>, Computer Science Student, IIT Guwahati
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
