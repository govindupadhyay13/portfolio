import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://govindupadhyay.vercel.app"),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "Govind Upadhyay",
    "DTU",
    "Delhi Technological University",
    "Software Engineering",
    "AI/ML",
    "Portfolio",
    "Trust.EO",
    "ICMLDE",
    "Agentic Deep Researcher",
  ],
  authors: [{ name: siteConfig.owner, url: siteConfig.links.github }],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    images: [
      {
        url: "/images/stadium-reveal.jpg",
        width: 1200,
        height: 675,
        alt: "The Career Mode — Govind Upadhyay Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/stadium-reveal.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[var(--color-lime)] selection:text-[#080D0B]">
        {children}
      </body>
    </html>
  );
}
