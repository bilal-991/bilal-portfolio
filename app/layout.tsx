import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", axes: ["opsz", "wdth"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--f-serif" });

export const metadata: Metadata = {
  title: "Muhammad Bilal · Custom Software, Apps & AI for Your Business",
  description: "I build custom business software, mobile apps and AI assistants that answer your customers 24/7, keep your systems in sync and take repetitive work off your team.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
