// src/app/guides/page.tsx
import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, ArrowRight, Sparkles } from "lucide-react";
import { GUIDES_DATA } from "@/data/guidesData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GCC-TBC Typing Study Guides & Articles | Marathi & English Exam Tips",
  description:
    "Read detailed study guides on GCC-TBC exam pattern, Remington GAIL Marathi keyboard shortcuts, increasing speed from 30 to 40 WPM, and MPSC typing skill test rules.",
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/[0.08] transition"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-500" />
            <span>मुख्य पानावर जा (Back to Home)</span>
          </Link>

          <Link
            href="/exam-guide"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
          >
            <span>संपूर्ण परीक्षा तक्ता पहा (Exam Overview)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Page Header */}
        <header className="glass-panel p-6 sm:p-10 rounded-3xl space-y-3 border border-slate-200/80 dark:border-white/[0.08] shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Study Guides &amp; Typing Articles</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            GCC-TBC टायपिंग अभ्यास व परीक्षा मार्गदर्शक लेख
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Remington GAIL कीबोर्ड लेआउट, वेग वाढवण्याचे तंत्र, MPSC स्किल टेस्ट नियम आणि परीक्षेतील गुणांकन पद्धतीवर सविस्तर मार्गदर्शक लेख.
          </p>
        </header>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES_DATA.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-white/[0.08] hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-500/25">
                    {guide.category}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {guide.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors leading-snug">
                  {guide.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {guide.subtitle}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs font-bold text-amber-600 dark:text-amber-400">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>संपूर्ण लेख वाचा</span>
                </span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <footer className="flex flex-wrap justify-between items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
          <span>© {new Date().getFullYear()} GCC TBC Typing Portal</span>
          <nav className="flex flex-wrap gap-4 font-semibold">
            <Link href="/" className="hover:text-amber-500 transition">Home</Link>
            <Link href="/about" className="hover:text-amber-500 transition">About Us</Link>
            <Link href="/contact" className="hover:text-amber-500 transition">Contact Us</Link>
            <Link href="/privacy-policy" className="hover:text-amber-500 transition">Privacy Policy</Link>
            <Link href="/disclaimer" className="hover:text-amber-500 transition">Disclaimer</Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}