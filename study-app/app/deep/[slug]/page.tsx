import Link from "next/link";
import { notFound } from "next/navigation";
import { DEEP, deepFor } from "@/lib/deep";
import { Figure, DeepDiagram } from "@/components/Diagrams";

export function generateStaticParams() {
  return DEEP.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = deepFor((await params).slug);
  return { title: d ? `Domain ${d.num} in full — CCDV-F Prep` : "Not found" };
}

export default async function DeepPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = deepFor((await params).slug);
  if (!d) notFound();

  const order = DEEP.slice().sort((a, b) => b.weight - a.weight);
  const idx = order.findIndex((x) => x.slug === d.slug);
  const next = order[idx + 1];

  return (
    <div className="flex flex-col gap-16">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">
          Domain {d.num} · {d.name} · lessons {d.lessons}
        </div>
        <h1 className="text-4xl font-semibold leading-tight">
          Domain {d.num} in full &mdash; {d.name}
        </h1>
        <p className="max-w-[64ch] text-lg text-muted">
          <strong className="text-ink">
            {d.weight}% &mdash; about {d.items} {d.items === 1 ? "item" : "items"}.
          </strong>{" "}
          {d.headline.en}
        </p>
        <p className="max-w-[64ch] text-lg text-muted">{d.headline.hg}</p>
        <p className="mono text-sm">
          <Link href={`/domains/${d.slug}`} className="text-muted hover:text-ink">
            &larr; the one-page summary
          </Link>
        </p>
      </header>

      {d.sections.map((s) => (
        <section key={s.n} className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <div className="eyebrow">lesson {s.lesson}</div>
            <h2 className="text-2xl font-semibold">
              {s.n}. {s.title}
            </h2>
          </div>

          {s.diagram && (
            <Figure caption={<>Read the diagram first, then the two columns under it.</>}>
              <DeepDiagram name={s.diagram} />
            </Figure>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2 border-l-2 border-modely pl-4">
              <div className="eyebrow">Simple English</div>
              {s.en.map((p, i) => (
                <p key={i} className="max-w-[58ch] text-[15px]">
                  {p}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-l-2 border-codey pl-4">
              <div className="eyebrow">Hinglish</div>
              {s.hg.map((p, i) => (
                <p key={i} className="max-w-[58ch] text-[15px]">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {s.traps?.map((t, i) => (
            <div key={i} className="max-w-[72ch] border-l-2 border-flag pl-4">
              <p className="text-[15px]">
                &ldquo;{t.claim}&rdquo;{" "}
                <span className="mono text-xs uppercase tracking-wider text-flag">false</span>
              </p>
              <p className="mt-1 text-sm text-muted">{t.truth}</p>
            </div>
          ))}
        </section>
      ))}

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          Every checkpoint from the lessons, {d.checkpoints.length} of them
        </h2>
        <p className="max-w-[62ch] text-muted">
          Answer each one out loud before you open it. Reading the answer without guessing first teaches you
          almost nothing.
        </p>
        <ul className="flex flex-col gap-3">
          {d.checkpoints.map((c, i) => (
            <li key={i}>
              <details className="border border-rule bg-surface p-4 [&_summary]:cursor-pointer">
                <summary className="text-[15px] font-medium">
                  <span className="mono mr-2 text-[11px] uppercase tracking-wider text-muted">{i + 1}</span>
                  {c.q}
                </summary>
                <p className="mt-3 max-w-[70ch] text-sm text-modely">{c.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">If you only memorise ten lines</h2>
        <ol className="flex max-w-[72ch] list-decimal flex-col gap-2 pl-5 text-[15px]">
          {d.tenLines.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ol>
        <p className="max-w-[72ch] text-muted">{d.closingHg}</p>
      </section>

      <nav className="flex flex-wrap gap-4 border-t border-rule pt-6 text-sm">
        <Link href="/deep" className="text-muted hover:text-ink">
          &larr; all domains
        </Link>
        {next && (
          <Link href={`/deep/${next.slug}`} className="ml-auto text-modely hover:text-ink">
            next: Domain {next.num} &mdash; {next.name} ({next.weight}%) &rarr;
          </Link>
        )}
      </nav>
    </div>
  );
}
