import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://highlightai.com"),
  title: "HighlightAI – Understand Anything You Highlight",
  description:
    "Highlight text anywhere on the web and instantly get AI-powered explanations, summaries, flashcards, and contextual insights.",
  keywords: [
    "HighlightAI",
    "AI Text Highlighter",
    "Browser Extension",
    "AI Study Tool",
    "AI Summarizer",
    "Flashcard Generator",
    "Learning Assistant",
  ],
  authors: [{ name: "Ram Tej Duvvuri" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo-192.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://highlightai.com",
    title: "HighlightAI – Understand Anything You Highlight",
    description:
      "Highlight text anywhere on the web and instantly get AI-powered explanations, summaries, flashcards, and contextual insights.",
    siteName: "HighlightAI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HighlightAI - Understand Anything You Highlight",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HighlightAI – Understand Anything You Highlight",
    description:
      "Highlight text anywhere on the web and instantly get AI-powered explanations, summaries, flashcards, and contextual insights.",
    images: ["/og-image.png"],
    creator: "@ramtejd",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "HighlightAI",
    "operatingSystem": "Windows, macOS, Linux, ChromeOS",
    "applicationCategory": "BrowserExtension",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "description":
      "Highlight text anywhere on the web and instantly get AI-powered explanations, summaries, flashcards, and contextual insights.",
    "creator": {
      "@type": "Person",
      "name": "Ram Tej Duvvuri",
      "jobTitle": "Computer Science Student",
      "alumniOf": "IIT Guwahati",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} font-sans dark`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#0A0B10] text-neutral-100 antialiased min-h-screen flex flex-col no-scrollbar relative">
        {/* Background Dot Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none dot-grid opacity-60" />
        {children}
      </body>
    </html>
  );
}
