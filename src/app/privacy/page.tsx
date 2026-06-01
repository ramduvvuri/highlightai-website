import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy – HighlightAI",
  description:
    "Privacy Policy for the HighlightAI browser extension. Learn how your data is handled, stored, and protected.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F3F4F6]">
      {/* Header */}
      <header className="border-b border-[rgba(255,255,255,0.08)] bg-[#0A0A0B]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-neutral-700 to-neutral-500 border border-white/10 flex items-center justify-center font-bold text-xs text-white">
              H
            </div>
            <span className="font-bold text-base text-white">
              Highlight<span className="text-[#B8BCC4]">AI</span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
            Legal
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-neutral-500">
            Effective Date: June 1, 2026 &middot; Last Updated: June 1, 2026
          </p>
        </div>

        <article className="space-y-10 text-sm text-[#B8BCC4] leading-relaxed">
          {/* 1. Introduction */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              1. Introduction
            </h2>
            <p>
              HighlightAI (&ldquo;the Extension&rdquo;) is a browser extension
              that allows users to select text on any webpage and receive
              AI-generated explanations, summaries, flashcards, and study
              insights. This Privacy Policy describes what data the Extension
              accesses, how it is processed and stored, and what controls are
              available to the user.
            </p>
            <p className="mt-3">
              HighlightAI is developed by Ram Tej Duvvuri (&ldquo;the
              Developer&rdquo;). The Developer does not operate any server,
              database, analytics service, or backend infrastructure that
              receives user data. All data processing occurs either locally in
              the user&rsquo;s browser or through third-party AI provider APIs
              configured and authenticated by the user.
            </p>
          </section>

          {/* 2. Data Collection */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              2. Data the Extension Accesses
            </h2>
            <p className="mb-3">
              The Extension accesses the following data, only in response to
              explicit user actions:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 pr-4 text-neutral-400 font-semibold">
                      Data Type
                    </th>
                    <th className="text-left py-2 pr-4 text-neutral-400 font-semibold">
                      When Accessed
                    </th>
                    <th className="text-left py-2 text-neutral-400 font-semibold">
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      User-selected text
                    </td>
                    <td className="py-2.5 pr-4">
                      When the user highlights text and clicks a toolbar action
                      or uses the keyboard shortcut
                    </td>
                    <td className="py-2.5">
                      Sent to the user&rsquo;s configured AI provider for
                      processing; optionally stored locally
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      Active tab URL &amp; page title
                    </td>
                    <td className="py-2.5 pr-4">
                      When the user pins a highlight or creates an AI
                      interaction
                    </td>
                    <td className="py-2.5">
                      Stored locally as source attribution metadata alongside
                      pinned items
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      Clipboard content
                    </td>
                    <td className="py-2.5 pr-4">
                      Only when standard text selection detection fails (e.g.
                      PDF viewer, Shadow DOM)
                    </td>
                    <td className="py-2.5">
                      Used as a fallback to identify selected text; never stored
                      or logged
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      User-entered API keys
                    </td>
                    <td className="py-2.5 pr-4">
                      When the user configures AI provider settings
                    </td>
                    <td className="py-2.5">
                      Stored locally in <code className="text-neutral-300 bg-white/5 px-1 rounded">chrome.storage.local</code>; sent
                      only to the corresponding AI provider endpoint
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Data NOT Collected */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              3. Data the Extension Does NOT Collect
            </h2>
            <ul className="list-disc list-inside space-y-1.5 ml-1">
              <li>Personally identifiable information (names, emails, phone numbers)</li>
              <li>Browsing history or tab enumeration</li>
              <li>Keystrokes, mouse movements, or general user activity</li>
              <li>Location or geolocation data</li>
              <li>Financial or payment information</li>
              <li>Health information</li>
              <li>Authentication credentials (passwords, session tokens)</li>
              <li>Personal communications (emails, messages)</li>
              <li>Analytics, telemetry, or crash reporting data</li>
            </ul>
            <p className="mt-3">
              The Extension does not contain any analytics SDK, tracking pixel,
              or telemetry framework. No data is transmitted to the Developer or
              any third party beyond the user&rsquo;s configured AI provider
              endpoints.
            </p>
          </section>

          {/* 4. How Data Is Stored */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              4. Local Data Storage
            </h2>
            <p className="mb-3">
              All user-generated content is stored entirely within the
              browser&rsquo;s local storage mechanisms:
            </p>
            <ul className="list-disc list-inside space-y-1.5 ml-1">
              <li>
                <strong className="text-white">IndexedDB</strong> — Chat history
                (interactions and sessions), flashcards, pinned highlights, text
                chunks for semantic search, embedding vectors, and tag alias
                corrections.
              </li>
              <li>
                <strong className="text-white">chrome.storage.local</strong> —
                User preferences, routing settings, AI provider API keys, and
                custom toolbar button configurations.
              </li>
            </ul>
            <p className="mt-3">
              This data never leaves the browser unless the user explicitly
              triggers an AI action that sends selected text to their configured
              AI provider.
            </p>
          </section>

          {/* 5. Third-Party AI Services */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              5. Third-Party AI Provider Communication
            </h2>
            <p className="mb-3">
              When the user triggers an AI action, the Extension sends the
              selected text (and optionally, prior conversation context) to one
              of the following endpoints, depending on the user&rsquo;s
              configuration:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 pr-4 text-neutral-400 font-semibold">
                      Provider
                    </th>
                    <th className="text-left py-2 pr-4 text-neutral-400 font-semibold">
                      Endpoint
                    </th>
                    <th className="text-left py-2 text-neutral-400 font-semibold">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      Ollama (local)
                    </td>
                    <td className="py-2.5 pr-4">
                      <code className="text-neutral-300 bg-white/5 px-1 rounded">http://localhost:11434</code>
                    </td>
                    <td className="py-2.5">
                      Runs entirely on the user&rsquo;s machine. No data leaves
                      the device.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      Google Gemini
                    </td>
                    <td className="py-2.5 pr-4">
                      <code className="text-neutral-300 bg-white/5 px-1 rounded">generativelanguage.googleapis.com</code>
                    </td>
                    <td className="py-2.5">
                      Requires user&rsquo;s own API key from Google AI Studio.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">Groq</td>
                    <td className="py-2.5 pr-4">
                      <code className="text-neutral-300 bg-white/5 px-1 rounded">api.groq.com</code>
                    </td>
                    <td className="py-2.5">
                      Requires user&rsquo;s own API key from Groq Console.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-white font-medium">
                      Hugging Face
                    </td>
                    <td className="py-2.5 pr-4">
                      <code className="text-neutral-300 bg-white/5 px-1 rounded">api-inference.huggingface.co</code>
                    </td>
                    <td className="py-2.5">
                      Requires user&rsquo;s own access token from Hugging Face.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              The Developer does not operate, control, or have access to any of
              these AI services. Users authenticate with their own API keys. The
              Extension does not share API keys across users, and API keys are
              never transmitted to the Developer.
            </p>
            <p className="mt-2">
              Each provider&rsquo;s data handling is governed by their respective
              privacy policies. Users should review the privacy policy of their
              chosen provider.
            </p>
          </section>

          {/* 6. AI Processing Disclosure */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              6. AI Processing Disclosure
            </h2>
            <p className="mb-3">
              HighlightAI uses artificial intelligence to generate explanations,
              summaries, flashcards, and subject tags from user-selected text.
              When a user highlights text and triggers an AI action:
            </p>
            <ol className="list-decimal list-inside space-y-1.5 ml-1">
              <li>
                The selected text is sent to the user&rsquo;s configured AI
                provider (local Ollama instance or cloud API).
              </li>
              <li>
                The AI provider processes the text and returns a generated
                response.
              </li>
              <li>
                The generated response is stored locally in the browser&rsquo;s
                IndexedDB.
              </li>
              <li>
                AI-generated flashcards and subject tags may be created
                automatically based on the highlighted text and stored locally.
              </li>
              <li>
                If semantic memory (RAG) is enabled, text embeddings are
                generated and stored locally for future retrieval.
              </li>
            </ol>
            <p className="mt-3">
              All AI-generated content is stored locally and is not transmitted
              to the Developer or any party other than the user&rsquo;s
              configured AI provider.
            </p>
          </section>

          {/* 7. Data Retention & Deletion */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              7. Data Retention and Deletion
            </h2>
            <p className="mb-3">
              All data persists locally in the browser until the user explicitly
              deletes it. The Extension provides the following deletion controls
              in the Settings panel:
            </p>
            <ul className="list-disc list-inside space-y-1.5 ml-1">
              <li>
                <strong className="text-white">Clear Chat History</strong> —
                Removes all AI conversations and sessions.
              </li>
              <li>
                <strong className="text-white">Clear Flashcards</strong> —
                Removes all generated and saved flashcards.
              </li>
              <li>
                <strong className="text-white">Clear Pins</strong> — Removes all
                pinned highlights and responses.
              </li>
              <li>
                <strong className="text-white">Clear Semantic Memory</strong> —
                Wipes the RAG vector index and text embeddings.
              </li>
              <li>
                <strong className="text-white">Factory Reset</strong> — Deletes
                all stored data, settings, and API keys. Returns the Extension
                to its initial state.
              </li>
            </ul>
            <p className="mt-3">
              Uninstalling the Extension from the browser also removes all
              locally stored data.
            </p>
          </section>

          {/* 8. Remote Code */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              8. Remote Code Execution
            </h2>
            <p>
              HighlightAI does not load, execute, or fetch any remote JavaScript,
              WebAssembly, or executable code at runtime. All Extension logic is
              bundled at build time and shipped as static files within the
              Extension package. Network requests are made only to AI inference
              API endpoints to send text for processing and receive text
              responses.
            </p>
          </section>

          {/* 9. Children's Privacy */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              9. Children&rsquo;s Privacy
            </h2>
            <p>
              HighlightAI is not directed at children under the age of 13. The
              Developer does not knowingly collect personal information from
              children under 13. Since the Extension does not collect personal
              information from any user and does not transmit data to the
              Developer, no data from children is collected or stored on
              Developer-controlled systems.
            </p>
          </section>

          {/* 10. No Tracking */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              10. No Tracking or Analytics
            </h2>
            <p>
              The Extension does not include any analytics SDK, tracking pixel,
              advertising framework, crash reporter, or telemetry mechanism. No
              usage data, performance metrics, error reports, or behavioral data
              is collected or transmitted to the Developer or any third party.
            </p>
          </section>

          {/* 11. Changes to This Policy */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              11. Changes to This Policy
            </h2>
            <p>
              This Privacy Policy may be updated from time to time. The
              &ldquo;Last Updated&rdquo; date at the top of this page will be
              revised to reflect the most recent changes. Continued use of the
              Extension after any changes constitutes acceptance of the updated
              policy. Users are encouraged to review this page periodically.
            </p>
          </section>

          {/* 12. Contact */}
          <section>
            <h2 className="text-lg font-bold text-white mb-3">
              12. Contact
            </h2>
            <p>
              If you have questions or concerns about this Privacy Policy or
              the Extension&rsquo;s data practices, you may contact the
              Developer:
            </p>
            <div className="mt-3 p-4 rounded-lg bg-[#181B20] border border-[rgba(255,255,255,0.08)]">
              <p className="text-white font-semibold text-xs">
                Ram Tej Duvvuri
              </p>
              <p className="text-xs mt-1">
                Email:{" "}
                <a
                  href="mailto:privacy@highlightai.com"
                  className="text-neutral-300 hover:text-white transition-colors underline underline-offset-2"
                >
                  privacy@highlightai.com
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

        {/* Footer nav */}
        <div className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-300 transition-colors">
            ← Back to Home
          </Link>
          <Link
            href="/terms"
            className="hover:text-neutral-300 transition-colors"
          >
            Terms of Service →
          </Link>
        </div>
      </main>
    </div>
  );
}
