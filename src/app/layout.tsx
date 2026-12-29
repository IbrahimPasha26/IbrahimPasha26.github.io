import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/lib/portfolio-data";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal"],
});

export const viewport: Viewport = {
  themeColor: "#F4F2EC",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: "Ibrahim Pasha J — Backend Engineer",
    template: "%s — Ibrahim Pasha J",
  },
  description:
    "Software Engineer Analyst at Capgemini in Bengaluru. Java, Spring Boot, RESTful APIs, SQL, and IBM Sterling OMS production systems.",
  keywords: [
    "Ibrahim Pasha J",
    "Software Engineer Analyst",
    "Capgemini",
    "Bengaluru",
    "IBM Sterling OMS",
    "Java Backend Developer",
    "Spring Boot",
    "RESTful APIs",
    "Claude Certified Developer",
  ],
  authors: [{ name: "Ibrahim Pasha J", url: PROFILE.siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PROFILE.siteUrl,
    title: "Ibrahim Pasha J — Backend Engineer",
    description:
      "Backend engineer at Capgemini in Bengaluru working on Java, Spring Boot, and IBM Sterling OMS production systems.",
    siteName: "Ibrahim Pasha J",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Pasha J — Backend Engineer",
    description:
      "Java, Spring Boot, SQL, and IBM Sterling OMS production engineering.",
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
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="font-sans bg-paper text-ink-secondary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-[13px] focus:font-medium focus:text-paper"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
