import Link from "next/link";
import { notFound } from "next/navigation";
import { DOMAINS, bySlug } from "@/lib/exam";
import { Reveal, StatusChip, Tag, TrapCard } from "@/components/Bits";
import { LessonView } from "@/components/LessonView";
import { hiFor, hiSummaryFor, lessonFor } from "@/lib/lessons";
import { Bi, Pair, PairHead } from "@/components/Hing";

export function generateStaticParams() {
  return DOMAINS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = bySlug(slug);
  return { title: d ? `${d.num}. ${d.name} — CCDV-F v1.1` : "Not found" };
}

export default async function DomainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = bySlug(slug);
  if (!d) notFound();

  const idx = DOMAINS.findIndex((x) => x.slug === slug);
  const prev = DOMAINS[idx - 1];
  const next = DOMAINS[idx + 1];

  return (
    <>
      <p className="eyebrow">
        Domain {d.num} · {d.weight}% · roughly {d.items} scored items
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-3xl font-semibold">{d.name}</h1>
        <StatusChip slug={d.slug} />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {d.weak && <Tag kind="weak" />}
        {d.subs.some((s) => s.isNew) && <Tag kind="new" />}
      </div>
      <Bi
        hi={
          <>{d.hiOneLine}</>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">{d.oneLine}</p>
      </Bi>

      <nav className="mt-6 flex flex-wrap gap-2">
        {d.subs.map((s) => (
          <a
            key={s.id}
            href={`#s${s.id.replace(".", "-")}`}
            className="rounded border border-rule px-3 py-1 text-sm text-muted hover:text-ink"
          >
            <span className="mono text-xs">{s.id}</span> {s.title}
          </a>
        ))}
      </nav>

      {d.subs.map((s) => (
        <section key={s.id} id={`s${s.id.replace(".", "-")}`} className="mt-12 scroll-mt-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-2">
            <h2 className="font-serif text-2xl font-semibold">
              <span className="mono text-base text-muted">{s.id}</span> {s.title}
            </h2>
            <span className="mono text-xs text-muted">{s.weight}% of the exam</span>
          </div>
          <p className="mt-1.5 text-xs text-muted">
            CertSafari lesson: <span className="italic">{s.lesson}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {s.isNew && <Tag kind="new" />}
            {s.deeper && <Tag kind="deeper" />}
          </div>

          <Bi
            hi={
              <>{s.hi}</>
            }
          >
            <p className="mt-4 text-[17px]">{s.what}</p>
          </Bi>

          {(() => {
            const lesson = lessonFor(s.id);
            return lesson ? <LessonView lesson={lesson} hi={hiFor(s.id)} id={s.id} /> : null;
          })()}

          {(() => {
            const sh = hiSummaryFor(s.id);
            return (
              <>
                <h3 className="mt-10 font-serif text-lg font-semibold">Know this cold</h3>
                {sh && <PairHead />}
                <ul className="mt-3 space-y-2.5">
                  {s.know.map((k, i) => (
                    <li key={i} className="flex gap-3 text-[15px]">
                      <span className="mono mt-1 shrink-0 text-[10px] text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Pair hi={sh?.know[i]} className="flex-1">
                        {k}
                      </Pair>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-7 font-serif text-lg font-semibold">Traps</h3>
                <div className="mt-3 grid gap-3">
                  {s.traps.map((t, i) => (
                    <TrapCard key={i} {...t} hiClaim={sh?.traps[i]?.claim} hiTruth={sh?.traps[i]?.truth} />
                  ))}
                </div>

                <h3 className="mt-7 font-serif text-lg font-semibold">Test yourself</h3>
                <div className="mt-1 rounded border border-rule bg-surface px-4">
                  {s.drills.map((dr, i) => (
                    <Reveal key={i} {...dr} hiQ={sh?.drills[i]?.q} hiA={sh?.drills[i]?.a} />
                  ))}
                </div>
              </>
            );
          })()}
        </section>
      ))}

      <nav className="mt-14 flex items-center justify-between gap-4 border-t border-rule pt-5 text-sm">
        {prev ? (
          <Link href={`/d/${prev.slug}`} className="text-muted hover:text-ink">
            ← {prev.num}. {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/d/${next.slug}`} className="text-right text-muted hover:text-ink">
            {next.num}. {next.name} →
          </Link>
        ) : (
          <Link href="/cheat" className="text-right text-muted hover:text-ink">
            Cheat sheet →
          </Link>
        )}
      </nav>
    </>
  );
}
