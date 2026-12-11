import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans, IBM_Plex_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { DomainBar } from "@/components/DomainBar";
import { EXAM } from "@/lib/exam";

const sans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const serif = IBM_Plex_Serif({ variable: "--font-plex-serif", subsets: ["latin"], weight: ["500", "600"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "CCDV-F Revision — guide v1.1",
  description:
    "Revision for the Claude Certified Developer – Foundations exam, exam guide v1.1 (7 December 2026 onwards). All eight domains, all 24 subdomains, in simple English with Hinglish.",
};

const NAV = [
  { href: "/", label: "Home" },
  { href: "/whats-new", label: "What's new" },
  { href: "/plan", label: "Study plan" },
  { href: "/prep", label: "Prep tracker" },
  { href: "/drill", label: "Drill" },
  { href: "/quiz", label: "Quiz" },
  { href: "/traps", label: "Traps" },
  { href: "/cheat", label: "Cheat sheet" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased`}>
          <div className="sticky top-0 z-20 bg-paper/95 backdrop-blur">
          <header className="border-b border-rule">
            <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4">
              <Link href="/" className="font-serif text-lg font-semibold">
                CCDV-F <span className="mono text-xs text-accent">v1.1</span>
              </Link>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {NAV.slice(1).map((n) => (
                  <Link key={n.href} href={n.href} className="text-muted hover:text-ink">
                    {n.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>
          <DomainBar />
          </div>
          <main className="mx-auto max-w-4xl px-4 pb-24 pt-9">{children}</main>
          <footer className="border-t border-rule">
            <p className="mx-auto max-w-4xl px-4 py-8 text-xs text-muted">
              Built against exam guide {EXAM.guide}: {EXAM.items} items ({EXAM.scored} scored,{" "}
              {EXAM.unscored} unscored), {EXAM.minutes} minutes, pass at {EXAM.cut} on a {EXAM.scale} range.
              Weights are the published blueprint weights; item counts are those weights applied to{" "}
              {EXAM.scored} scored items and are approximate. This is study material, not an official
              Anthropic product.
            </p>
          </footer>
      </body>
    </html>
  );
}
