import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingCTA } from "@/components/floating-cta";

export const metadata: Metadata = {
  title: "Terms of Service – HighlightAI",
  description:
    "Terms of Service for the HighlightAI browser extension.",
};

export default function TermsOfService() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-white/10 selection:text-[#F3F4F6]">
      {/* Restrained Ambient Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-white/[0.03] via-white/[0.005] to-transparent blur-[120px]" />
      </div>

      <Header />

      <main className="flex-1 w-full relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Legal
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
            Terms of Service
          </h1>
          <p className="text-sm text-neutral-500">
            Effective Date: June 1, 2026 &middot; Last Updated: June 1, 2026
          </p>
        </div>

        <article className="space-y-10 text-sm text-[#B8BCC4] leading-relaxed">
          {/* 1. Acceptance */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By installing, accessing, or using the HighlightAI browser
              extension (&ldquo;the Extension&rdquo;), you agree to be bound by
              these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree
              to these Terms, do not install or use the Extension.
            </p>
          </section>

          {/* 2. Description */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              2. Description of the Extension
            </h2>
            <p>
              HighlightAI is a browser extension that allows users to select
              text on web pages and receive AI-generated explanations,
              summaries, flashcards, and study insights. The Extension processes
              text through the user&rsquo;s configured AI providers (local
              Ollama instance or third-party cloud APIs) and stores generated
              content locally in the browser.
            </p>
          </section>

          {/* 3. User Responsibilities */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              3. User Responsibilities
            </h2>
            <ul className="list-disc list-inside space-y-1.5 ml-1">
              <li>
                You are responsible for obtaining and managing your own API keys
                for third-party AI services (Google Gemini, Groq, Hugging Face).
              </li>
              <li>
                You are responsible for complying with the terms of service of
                any third-party AI provider you configure within the Extension.
              </li>
              <li>
                You are responsible for the content you submit for AI
                processing. Do not submit confidential, classified, or
                third-party proprietary content to cloud AI providers without
                appropriate authorization.
              </li>
              <li>
                You are responsible for safeguarding your API keys. The Extension
                stores them locally in your browser but does not provide
                additional encryption beyond browser-native storage mechanisms.
              </li>
            </ul>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              4. Third-Party AI Services
            </h2>
            <p>
              The Extension communicates with third-party AI providers solely at
              the user&rsquo;s direction and using the user&rsquo;s own API
              credentials. The Developer does not operate, endorse, or guarantee
              the availability, accuracy, or reliability of any third-party AI
              service. Your use of third-party AI services is governed by their
              respective terms of service and privacy policies:
            </p>
            <ul className="list-disc list-inside space-y-1.5 ml-1 mt-3">
              <li>
                <a
                  href="https://ai.google.dev/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white underline underline-offset-2 transition-colors"
                >
                  Google Gemini API Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="https://groq.com/terms-of-use/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white underline underline-offset-2 transition-colors"
                >
                  Groq Terms of Use
                </a>
              </li>
              <li>
                <a
                  href="https://huggingface.co/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white underline underline-offset-2 transition-colors"
                >
                  Hugging Face Terms of Service
                </a>
              </li>
            </ul>
          </section>

          {/* 5. AI-Generated Content */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              5. AI-Generated Content Disclaimer
            </h2>
            <p>
              Content generated by AI providers (explanations, summaries,
              flashcards, tags) is provided on an &ldquo;as is&rdquo; basis. The
              Developer does not guarantee the accuracy, completeness, or
              reliability of AI-generated content. AI outputs may contain
              errors, omissions, or inaccuracies. Users should independently
              verify any information obtained through the Extension before
              relying on it for academic, professional, or other critical
              purposes.
            </p>
          </section>

          {/* 6. Intellectual Property */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              6. Intellectual Property
            </h2>
            <p>
              The Extension&rsquo;s source code, design, icons, and
              documentation are the intellectual property of the Developer. The
              Extension is provided for personal, non-commercial use. You may
              not reverse-engineer, decompile, modify, or redistribute the
              Extension&rsquo;s compiled code without explicit permission.
            </p>
            <p className="mt-3">
              Content you create using the Extension (pinned highlights,
              flashcards, chat history) remains your intellectual property.
            </p>
          </section>

          {/* 7. Limitation of Liability */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              7. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, the Developer
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, including but not limited to
              loss of data, loss of profits, or interruption of use, arising
              from or related to your use of the Extension.
            </p>
            <p className="mt-3">
              The Extension is provided &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; without warranties of any kind, either express or
              implied, including but not limited to implied warranties of
              merchantability, fitness for a particular purpose, and
              non-infringement.
            </p>
          </section>

          {/* 8. Data and Privacy */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              8. Data and Privacy
            </h2>
            <p>
              Your use of the Extension is also governed by our{" "}
              <Link
                href="/privacy"
                className="text-neutral-300 hover:text-white underline underline-offset-2 transition-colors"
              >
                Privacy Policy
              </Link>
              , which describes what data the Extension accesses and how it is
              handled.
            </p>
          </section>

          {/* 9. Termination */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              9. Termination
            </h2>
            <p>
              You may stop using the Extension at any time by uninstalling it
              from your browser. Uninstallation removes all locally stored data
              associated with the Extension. The Developer reserves the right to
              discontinue the Extension or remove it from browser extension
              stores at any time without notice.
            </p>
          </section>

          {/* 10. Changes */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              10. Changes to These Terms
            </h2>
            <p>
              These Terms may be updated from time to time. The &ldquo;Last
              Updated&rdquo; date at the top of this page will be revised to
              reflect the most recent changes. Continued use of the Extension
              after changes are posted constitutes your acceptance of the
              revised Terms.
            </p>
          </section>

          {/* 11. Contact */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              11. Contact
            </h2>
            <p>
              If you have questions about these Terms, you may contact the
              Developer:
            </p>
            <div className="mt-3 p-4 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)]">
              <p className="text-white font-semibold text-xs">
                Ram Tej Duvvuri
              </p>
              <p className="text-xs mt-1">
                Email:{" "}
                <a
                  href="mailto:ramtejduvvuri24@gmail.com"
                  className="text-neutral-300 hover:text-white transition-colors underline underline-offset-2"
                >
                  ramtejduvvuri24@gmail.com
                </a>
              </p>
              <p className="text-xs mt-1">
                GitHub:{" "}
                <a
                  href="https://github.com/ramduvvuri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors underline underline-offset-2"
                >
                  github.com/ramduvvuri
                </a>
              </p>
            </div>
          </section>
        </article>

      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
