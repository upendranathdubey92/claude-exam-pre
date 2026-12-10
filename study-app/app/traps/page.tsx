import Link from "next/link";
import { DOMAINS } from "@/lib/exam";

export const metadata = { title: "Traps — CCDV-F Prep" };

const VERDICT: Record<string, { label: string; cls: string }> = {
  false: { label: "false", cls: "text-flag" },
  true: { label: "true", cls: "text-modely" },
  careful: { label: "careful", cls: "text-codey" },
};

export default function TrapsPage() {
  const all = DOMAINS.flatMap((d) => d.traps.map((t) => ({ ...t, domain: d })));
  const drills = DOMAINS.flatMap((d) => d.drills.map((q) => ({ ...q, domain: d })));

  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">Every trap, every domain</div>
        <h1 className="text-4xl font-semibold leading-tight">The {all.length} claims that look right</h1>
        <p className="max-w-[62ch] text-lg text-muted">
          Distractors on this exam are plausible, not silly. These are the ones worth recognising on sight &mdash;
          read them the morning of, then the {drills.length} drills below.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        {all.map((t, i) => (
          <div key={i} className="max-w-[72ch] border-l-2 border-flag pl-4">
            <Link href={`/domains/${t.domain.slug}`} className="mono text-[11px] uppercase tracking-wider text-muted hover:text-ink">
              {t.domain.short}
            </Link>
            <p className="text-[15px]">
              &ldquo;{t.claim}&rdquo;{" "}
              <span className={`mono text-xs uppercase tracking-wider ${VERDICT[t.verdict].cls}`}>
                {VERDICT[t.verdict].label}
              </span>
            </p>
            <p className="mt-1 text-sm text-muted">{t.truth}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Rapid drills</h2>
        <ul className="flex flex-col gap-3">
          {drills.map((q, i) => (
            <li key={i}>
              <details className="border border-rule bg-surface p-4 [&_summary]:cursor-pointer">
                <summary className="text-[15px] font-medium">
                  <span className="mono mr-2 text-[11px] uppercase tracking-wider text-muted">
                    {q.domain.short}
                  </span>
                  {q.q}
                </summary>
                <p className="mt-3 max-w-[66ch] text-sm text-modely">{q.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
