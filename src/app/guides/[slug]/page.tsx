// src/app/guides/[slug]/page.tsx
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, CheckCircle2, ArrowRight, Timer } from "lucide-react";
import { GUIDES_DATA } from "@/data/guidesData";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDES_DATA.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_DATA.find((g) => g.slug === slug);

  if (!guide) {
    return {
      title: "Guide Not Found | GCC-TBC Typing",
    };
  }

  return {
    title: `${guide.title} | GCC-TBC Typing`,
    description: guide.description,
    keywords: guide.keywords,
  };
}

export default async function SingleGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = GUIDES_DATA.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = GUIDES_DATA.filter((g) => g.slug !== guide.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Navigation */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/[0.08] transition"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-500" />
            <span>सर्व मार्गदर्शक लेख पहा (All Guides)</span>
          </Link>

          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-amber-500 transition"
          >
            Home
          </Link>
        </div>

        {/* Main Article Content */}
        <article className="glass-panel p-6 sm:p-10 rounded-3xl space-y-8 border border-slate-200/80 dark:border-white/[0.08] shadow-xl">
          <header className="space-y-3 border-b border-slate-200 dark:border-white/[0.08] pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold">
                <BookOpen className="w-3.5 h-3.5" />
                {guide.category}
              </span>
              <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {guide.readTime}
              </span>
              <span className="text-slate-400">• Updated: {guide.publishedDate}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              {guide.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {guide.subtitle}
            </p>
          </header>

          {/* Article Sections */}
          <div className="space-y-7 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {guide.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Practice CTA Banner */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                आता प्रत्यक्ष टायपिंगचा सराव सुरू करायचा का?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                ७ मिनिटांच्या स्पीड टेस्टमध्ये तुमचा वेग आणि अचूकता मोफत तपासा.
              </p>
            </div>
            <Link
              href="/speed-test"
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-2 shrink-0"
            >
              <Timer className="w-4 h-4" />
              <span>स्पीड टेस्ट सुरू करा</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>

        {/* Related Guides */}
        <section className="space-y-4">
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            इतर उपयुक्त मार्गदर्शक लेख (Related Guides)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                className="glass-panel p-5 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] hover:border-emerald-500/40 transition space-y-2"
              >
                <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                  {rel.category}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {rel.title}
                </h4>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap justify-between items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
          <span>© {new Date().getFullYear()} GCC TBC Typing Portal</span>
          <nav className="flex flex-wrap gap-4 font-semibold">
            <Link href="/" className="hover:text-emerald-500 transition">Home</Link>
            <Link href="/guides" className="hover:text-emerald-500 transition">Study Guides</Link>
            <Link href="/about" className="hover:text-emerald-500 transition">About Us</Link>
            <Link href="/contact" className="hover:text-emerald-500 transition">Contact Us</Link>
            <Link href="/privacy-policy" className="hover:text-emerald-500 transition">Privacy Policy</Link>
            <Link href="/disclaimer" className="hover:text-emerald-500 transition">Disclaimer</Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}