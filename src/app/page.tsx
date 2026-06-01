import React from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { WhoIsThisFor } from "@/components/who-is-this-for";
import { HowItWorks } from "@/components/how-it-works";
import { Screenshots } from "@/components/screenshots";
import { SocialProof } from "@/components/social-proof";
import { Roadmap } from "@/components/roadmap";
import { PrivacySection } from "@/components/privacy";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { FloatingCTA } from "@/components/floating-cta";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-white/10 selection:text-[#F3F4F6]">
      {/* Restrained Ambient Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-white/[0.03] via-white/[0.005] to-transparent blur-[120px]" />
      </div>

      {/* Header Navigation */}
      <Header />

      {/* Main Sections Wrapper */}
      <main className="flex-1 w-full relative z-10">
        <Hero />
        <Features />
        <WhoIsThisFor />
        <HowItWorks />
        <Screenshots />
        <SocialProof />
        <Roadmap />
        <PrivacySection />
        <FAQ />
      </main>

      {/* Footer & Floating CTA */}
      <Footer />
      <FloatingCTA />
    </div>
  );
}
