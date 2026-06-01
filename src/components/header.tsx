"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Features", href: "#features" },
    { name: "Who Is It For", href: "#who-is-it-for" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0B]/85 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-neutral-700 to-neutral-500 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="font-bold text-base tracking-tight text-white group-hover:text-[#B8BCC4] transition-colors duration-300">
            Highlight<span className="text-[#B8BCC4]">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[#B8BCC4] hover:text-white text-xs font-medium tracking-wide transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/ramduvvuri"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "text-xs font-semibold text-[#B8BCC4] hover:text-white hover:bg-white/5 cursor-pointer"
            )}
          >
            Developer
          </a>
          <a
            href={isHome ? "#hero" : "/#hero"}
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-[#181B20] border border-[rgba(255,255,255,0.08)] hover:bg-[#1F2329] text-[#F3F4F6] font-semibold text-xs py-4 px-4 rounded-lg transition-all duration-300 group cursor-pointer"
            )}
          >
            Install Extension
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-neutral-300 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)] py-6 px-6 flex flex-col gap-6 animate-in fade-in slide-in-from-top-3 duration-250">
          {isHome && (
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[#B8BCC4] hover:text-white text-sm font-medium py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          )}
          <div className={cn("flex flex-col gap-3", isHome ? "pt-2" : "pt-0")}>
            <a
              href="https://github.com/ramduvvuri"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-[rgba(255,255,255,0.08)] hover:bg-white/5 text-[#B8BCC4] w-full text-center text-xs py-4"
              )}
            >
              Developer GitHub
            </a>
            <a
              href={isHome ? "#hero" : "/#hero"}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-[#181B20] border border-[rgba(255,255,255,0.08)] text-white w-full text-center text-xs py-4"
              )}
            >
              Install Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
