import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/lib/portfolio-data";
import { AmbientBackground } from "@/components/AmbientBackground";
import { InteractiveCanvas } from "@/components/InteractiveCanvas";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#04050B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: "Ibrahim Pasha J | Backend Engineer and IBM Sterling OMS Specialist",
    template: "%s | Ibrahim Pasha J",
  },
  description:
    "Portfolio of Ibrahim Pasha J, Software Engineer Analyst at Capgemini in Bengaluru. Java, Spring Boot, RESTful APIs, IBM Sterling OMS operations, and enterprise backend engineering.",
  keywords: [
    "Ibrahim Pasha J",
    "Software Engineer Analyst",
    "Capgemini",
    "Bengaluru",
    "IBM Sterling OMS",
    "Java Backend Developer",
    "Spring Boot",
    "Enterprise Systems",
    "RESTful APIs",
    "Claude Certified Developer",
  ],
  authors: [{ name: "Ibrahim Pasha J", url: PROFILE.siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PROFILE.siteUrl,
    title: "Ibrahim Pasha J | Backend Engineer and IBM Sterling OMS Specialist",
    description:
      "Keeping enterprise order systems and Java backends reliable under real production load. Explore live OMS pipeline simulation, system case studies, and engineering craft.",
    siteName: "Ibrahim Pasha J",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Pasha J | Backend Engineer and IBM Sterling OMS Specialist",
    description:
      "Software Engineer Analyst at Capgemini. Java, Spring Boot, IBM Sterling OMS, and enterprise backend systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans bg-[#04050B] text-ink-secondary antialiased">
        <AmbientBackground />
        <InteractiveCanvas />
        <ScrollProgressBar />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-ink-primary focus:px-3 focus:py-2 focus:text-surface-base focus:button-sm"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
