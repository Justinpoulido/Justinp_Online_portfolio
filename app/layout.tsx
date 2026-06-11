import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://justinpoulido.dev"),
  title: {
    default: "Justin Poulido | Developer, Systems Builder & Automation Specialist",
    template: "%s | Justin Poulido",
  },
  description:
    "Justin Poulido builds web applications, automates business workflows, and solves real-world operational challenges through software, AI, and intelligent automation.",
  keywords: [
    "Justin Poulido",
    "software developer",
    "automation specialist",
    "IT solutions",
    "Next.js developer",
    "AI integration",
    "business systems",
  ],
  openGraph: {
    title: "Justin Poulido | Developer & Systems Builder",
    description:
      "Software, AI, automation, and cloud systems built around real business operations.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
