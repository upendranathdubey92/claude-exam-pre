import Link from "next/link";
import { DOMAINS, EXAM } from "@/lib/exam";
import { StatusChip, Tag } from "@/components/Bits";
import { Bi } from "@/components/Hing";

const newCount = DOMAINS.flatMap((d) => d.subs).filter((s) => s.isNew).length;

export default function Home() {
  const max = Math.max(...DOMAINS.map((d) => d.weight));

  return (
    <>
      <p className="eyebrow">Revision — exam guide v1.1</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
        Everything on the new paper, in plain words
      </h1>
      <Bi
        hi={
          <>
            Aath domains, 24 subdomains, naye guide ke hisaab se jo 7 December 2026 se lagu hota hai. Tumne purana
            v1.0 padha tha, isliye pehle &ldquo;What&apos;s new&rdquo; dekho — usme sirf farak likha hai.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Eight domains, 24 subdomains, built for the guide that takes effect on 7 December 2026. You studied
          the old v1.0 paper, so start with <Link href="/whats-new" className="text-accent underline">what&apos;s
          new</Link> — it is the difference, nothing else.
        </p>
      </Bi>

      {/* ── exam facts ─────────────────────────────────────────── */}
      <section className="mt-9 rounded border border-rule bg-surface p-5">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="font-serif text-xl font-semibold">The paper you will sit</h2>
          <span className="mono text-xs text-muted">
            exam not booked yet &middot; the plan is relative, start it any day
          </span>
        </div>
        <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {[
            ["Questions", `${EXAM.items} — ${EXAM.scored} scored, ${EXAM.unscored} unscored`],
            ["Time", `${EXAM.minutes} minutes`],
            ["Pace", EXAM.paceLabel],
            ["Pass mark", `${EXAM.cut} on a ${EXAM.scale} range`],
            ["Format", EXAM.format],
            ["Delivery", EXAM.delivery],
            ["Retakes", EXAM.retakes],
            ["Score report", EXAM.report],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow">{k}</dt>
              <dd className="text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>
        <Bi
          hi={
            <>
              Asli badlav speed ka hai. v1.0 me 2 min 15 s per question milte the, v1.1 me 1 min 43 s. Aur sawaal
              scenario-based hain, matlab padhne me lambe. Isi speed par practice karo.
            </>
          }
        >
          <p className="mt-4 border-t border-rule pt-3 text-[15px]">
            <strong>The pace is the real change.</strong> v1.0 gave you 2 min 15 s a question. v1.1 gives you
            1 min 43 s, and the questions are scenario-based, so the stems are longer. Practise at that speed.
          </p>
        </Bi>
      </section>

      {/* ── where you stand ────────────────────────────────────── */}
      <section className="mt-6 rounded border border-flag/30 bg-surface p-5">
        <h2 className="font-serif text-xl font-semibold">Where you stand</h2>
        <Bi
          hi={
            <>
              Tumne Domain 1, 2, 3, 4 purane pattern par kiye the. Domain 1 aur 2 weak hain aur naye paper ka 37%
              hain — plan me inhe sabse bade din diye gaye hain. {newCount} subdomains bilkul naye hain, yaani
              paper ka 17.75% aisa hai jo tumne dekha hi nahi.
            </>
          }
        >
          <ul className="mt-3 space-y-2 text-[15px]">
            <li>
              You covered Domains 1, 2, 3 and 4 on the <strong>old</strong> v1.0 pattern. Domain 3 and Domain 4
              changed the most of those four — between them they went from 6% to 18%.
            </li>
            <li>
              Domains 1 and 2 are your weak ones, and together they are <strong>37%</strong> of the new paper.
              They get the two biggest days in the plan.
            </li>
            <li>
              {newCount} subdomains are new with zero v1.0 coverage. That is {" "}
              <strong>17.75%</strong> of the paper you have never seen.
            </li>
          </ul>
        </Bi>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/whats-new" className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper">
            Start with what&apos;s new
          </Link>
          <Link href="/plan" className="rounded border border-rule px-4 py-2 text-sm">
            See the 7-day plan
          </Link>
        </div>
      </section>

      {/* ── weights ────────────────────────────────────────────── */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold">Where the marks are</h2>
        <ul className="mt-4 space-y-2">
          {[...DOMAINS]
            .sort((a, b) => b.weight - a.weight)
            .map((d) => (
              <li key={d.slug} className="flex items-center gap-3">
                <span className="mono w-6 shrink-0 text-xs text-muted">D{d.num}</span>
                <Link href={`/d/${d.slug}`} className="w-56 shrink-0 truncate text-sm hover:text-accent">
                  {d.name}
                </Link>
                <span className="h-3 grow rounded-sm bg-raised" aria-hidden>
                  <span
                    className="block h-3 rounded-sm bg-accent"
                    style={{ width: `${(d.weight / max) * 100}%` }}
                  />
                </span>
                <span className="mono w-20 shrink-0 text-right text-xs text-muted">
                  {d.weight}% · ~{d.items}
                </span>
              </li>
            ))}
        </ul>
      </section>

      {/* ── domains ────────────────────────────────────────────── */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold">The eight domains</h2>
        <p className="mt-1 text-sm text-muted">
          Tap the status chip to mark a domain not started → in progress → done. It is saved in this browser.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {DOMAINS.map((d) => (
            <div key={d.slug} className="rounded border border-rule bg-surface p-4">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/d/${d.slug}`} className="font-serif text-lg font-semibold hover:text-accent">
                  {d.num}. {d.name}
                </Link>
                <StatusChip slug={d.slug} />
              </div>
              <p className="mono mt-1 text-xs text-muted">
                {d.weight}% · ~{d.items} items · {d.subs.length} subdomains
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {d.weak && <Tag kind="weak" />}
                {d.subs.some((s) => s.isNew) && <Tag kind="new" />}
              </div>
              <p className="mt-3 text-[15px] text-muted">{d.oneLine}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {d.subs.map((s) => (
                  <li key={s.id} className="flex gap-2">
                    <span className="mono shrink-0 text-xs text-muted">{s.id}</span>
                    <span>{s.title}</span>
                    {s.isNew && <span className="mono shrink-0 text-[10px] text-accent">NEW</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
