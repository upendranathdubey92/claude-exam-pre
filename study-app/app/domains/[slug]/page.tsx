import Link from "next/link";
import { notFound } from "next/navigation";
import { DOMAINS, order } from "@/lib/exam";
import { DomainDiagrams, PATTERNS } from "@/components/Diagrams";
import WeightChart from "@/components/WeightChart";
import { DomainIntro, DomainLearning, Say } from "@/components/Lang";
import { deepFor } from "@/lib/deep";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOMAINS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DOMAINS.find((x) => x.slug === slug);
  return { title: d ? `${d.name} — CCDV-F Prep` : "CCDV-F Prep" };
}

export default async function DomainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DOMAINS.find((x) => x.slug === slug);
  if (!d) notFound();

  const deep = deepFor(d.slug);
  const teaching = order("start");
  const idx = teaching.findIndex((x) => x.slug === d.slug);
  const prev = teaching[idx - 1];
  const next = teaching[idx + 1];

  return (
    <article className="flex flex-col gap-14">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">
          <Say k="Domain" /> {d.num} · {d.weight}% · ~{d.items} <Say k="of 53 items" />
        </div>
        <h1 className="text-4xl font-semibold leading-tight">{d.name}</h1>
        <DomainIntro d={d} />
        {deep && (
          <Link
            href={`/deep/${d.slug}`}
            className="flex max-w-[66ch] flex-col gap-1 border border-modely bg-surface p-4 hover:bg-raised"
          >
            <span className="mono text-[11px] uppercase tracking-wider text-modely">
              full notes &mdash; poore notes
            </span>
            <span className="text-[15px] font-medium">
              Domain {d.num} in full, with diagrams &mdash; English + Hinglish &rarr;
            </span>
            <span className="mono text-[11px] text-muted">
              {deep.sections.length} sections · {deep.sections.filter((s) => s.diagram).length} diagrams ·{" "}
              {deep.checkpoints.length} checkpoints · lessons {deep.lessons}
            </span>
          </Link>
        )}
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="Skills, and what each is worth" />
        </h2>
        <p className="max-w-[66ch] text-sm text-muted">
          <Say k="skills intro" />
        </p>
        <ul className="flex flex-col gap-3">
          {d.skills.map((s) => (
            <li key={s.name} className="border border-rule bg-surface p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold">{s.name}</h3>
                <span className="mono text-sm tabular-nums text-modely">{s.weight}%</span>
              </div>
              <p className="mt-1 max-w-[66ch] text-sm text-muted">{s.blurb}</p>
              <div className="mt-3 h-1 w-full bg-raised">
                <div className="h-1 bg-modely" style={{ width: `${(s.weight / 8.6) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">
          <Say k="The mechanism" />
        </h2>
        <DomainDiagrams slug={d.slug} />
      </section>

      {d.slug === "agents-and-workflows" && (
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">
            <Say k="The five workflow patterns" />
          </h2>
          <p className="max-w-[66ch] text-muted">
            <Say k="patterns intro" />
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {PATTERNS.map((p) => (
              <div key={p.name} className="flex flex-col gap-3 border border-rule bg-surface p-4">
                <h3 className="text-base font-semibold">{p.name}</h3>
                <div className="figwrap">{p.svg}</div>
                <div
                  className={`mono text-[11px] uppercase tracking-wider ${
                    p.tone === "code" ? "text-codey" : "text-modely"
                  }`}
                >
                  {p.own}
                </div>
                <p className="text-sm text-muted">{p.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <DomainLearning d={d} />

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="Where this sits" />
        </h2>
        <WeightChart highlight={d.slug} />
      </section>

      <nav className="flex flex-wrap justify-between gap-4 border-t border-rule pt-6 text-sm">
        {prev ? (
          <Link href={`/domains/${prev.slug}`} className="text-muted hover:text-ink">
            ← {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/domains/${next.slug}`} className="text-muted hover:text-ink">
            {next.name} →
          </Link>
        ) : (
          <Link href="/plan" className="text-muted hover:text-ink">
            <Say k="The 7-day plan" /> →
          </Link>
        )}
      </nav>
    </article>
  );
}
