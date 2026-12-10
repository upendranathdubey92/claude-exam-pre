import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans, IBM_Plex_Serif, IBM_Plex_Mono, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LangProvider, LangSwitch, Say } from "@/components/Lang";
import DomainMenu from "@/components/DomainMenu";
import { order } from "@/lib/exam";
import { deepFor } from "@/lib/deep";

const sans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const serif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CCDV-F Prep",
  description:
    "All eight Claude Certified Developer – Foundations domains, diagrammed, weighted and ordered.",
};

const menuItems = order("high").map((d) => {
  const deep = deepFor(d.slug);
  return { slug: d.slug, num: d.num, name: d.name, weight: d.weight, items: d.items, hasNotes: !!deep, lessons: deep?.lessons };
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${serif.variable} ${mono.variable} ${devanagari.variable} antialiased`}
      >
        <LangProvider>
          <header className="border-b border-rule">
            <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
              <Link href="/" className="font-serif text-lg font-semibold">
                CCDV-F Prep
              </Link>
              <div className="flex gap-5 text-sm">
                <DomainMenu items={menuItems} />
                <Link href="/simple" className="text-muted hover:text-ink">
                  <Say k="Simple language" />
                </Link>
                <Link href="/deep" className="text-muted hover:text-ink">
                  <Say k="Full notes" />
                </Link>
                <Link href="/plan" className="text-muted hover:text-ink">
                  <Say k="7-day plan" />
                </Link>
                <Link href="/traps" className="text-muted hover:text-ink">
                  <Say k="Traps" />
                </Link>
              </div>
              <div className="ml-auto">
                <LangSwitch />
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-5xl px-5 pb-24 pt-10">{children}</main>
        <footer className="border-t border-rule">
          <p className="mx-auto max-w-5xl px-5 py-8 text-xs text-muted">
            Content follows the Claude Certified Developer &ndash; Foundations Exam Guide v1.0 (effective July
            2026): 53 items, 120 minutes, scaled cut score 720 of 1,000, $125, valid 12 months, delivered by
            Pearson VUE. Weights are the published blueprint weights; item counts are those weights applied to
            53 and are approximate.
          </p>
        </footer>
        </LangProvider>
      </body>
    </html>
  );
}
