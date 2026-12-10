// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.gcctbctyping.in"
  ),
  title: {
    default: "GCC-TBC Typing Practice Portal | Marathi & English 30/40 WPM",
    template: "%s | GCC-TBC Typing",
  },
  description:
    "Free Maharashtra GCC-TBC speed test and typing exam practice portal. Practice official Marathi 30/40 WPM and English 30/40/50/60 WPM batch passages with real 7-minute timer, LCS mistake evaluation, and instant marks.",
  keywords: [
    "GCC TBC typing practice",
    "gcctbctyping.in",
    "GCC TBC Marathi typing 30 wpm",
    "Marathi typing exam practice",
    "English typing test 30 wpm 40 wpm",
    "MSCE Pune typing exam",
    "GCC TBC previous year question passages",
    "Remington GAIL marathi keyboard",
    "GCC TBC speed test 7 minutes",
  ],
  authors: [{ name: "GCC-TBC Typing Team" }],
  creator: "GCC-TBC Typing",
  publisher: "GCC-TBC Typing",
  category: "Education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: "mr_IN",
    url: "https://www.gcctbctyping.in",
    siteName: "GCC-TBC Typing",
    title: "GCC-TBC Typing Practice Portal | Marathi & English Speed Test",
    description:
      "Practice official GCC-TBC Marathi and English typing passages with 7-minute exam timer, accurate mistake tracking, and instant marks evaluation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GCC-TBC Typing Practice Portal",
    description:
      "Official Maharashtra GCC-TBC speed test simulation with Marathi & English batch passages.",
  },
  other: {
    "google-adsense-account": "ca-pub-3044053268278256",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "GCC-TBC Typing Practice Portal",
      url: "https://www.gcctbctyping.in",
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      description:
        "Online typing speed exam simulation tool for Maharashtra GCC-TBC examinations supporting Marathi and English speeds.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "GCC-TBC मराठी ३० परीक्षेसाठी कोणता कीबोर्ड लेआउट लागतो?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GCC-TBC मराठी परीक्षेसाठी प्रामुख्याने Remington Marathi (GAIL) कीबोर्ड लेआउट वापरला जातो.",
          },
        },
        {
          "@type": "Question",
          name: "GCC-TBC टायपिंग परीक्षेत उत्तीर्ण होण्यासाठी किती गुण लागतात?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "स्पीड पॅसेज चाचणी ही एकूण ४० गुणांची असते. उत्तीर्ण होण्यासाठी उमेदवाराला किमान १६ गुण मिळवणे बंधनकारक असते.",
          },
        },
        {
          "@type": "Question",
          name: "येथे सराव करण्यासाठी जुन्या परीक्षांचे उताऱ्यांचे बॅचेस उपलब्ध आहेत का?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "होय, येथे July 2026, April 2026, January 2026 आणि October 2025 या परीक्षा सत्रांचे ३० आणि ४० WPM चे सर्व अधिकृत बॅच पॅसेजेस मोफत उपलब्ध आहेत.",
          },
        },
        {
          "@type": "Question",
          name: "टाईप करताना एका चुकीमुळे पुढचे सर्व शब्द लाल होतात का?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "नाही, आमच्या प्रगत LCS (Diff Alignment) अल्गोरिदममुळे एखादा शब्द सुटला तरी उर्वरित बरोबर टाईप केलेले शब्द अचूक ओळखले जातात आणि फक्त चुकलेला शब्दच लाल दिसतो.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col justify-between">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>

        {/* Google AdSense Script (Loads safely after hydration) */}
        <Script
          id="adsbygoogle-init"
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3044053268278256"
          crossOrigin="anonymous"
        />

        {/* Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <Analytics />
      </body>
    </html>
  );
}