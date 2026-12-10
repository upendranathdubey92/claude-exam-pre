import Link from "next/link";
import { CHANGES } from "@/lib/plan";
import { DOMAINS } from "@/lib/exam";
import { Bi } from "@/components/Hing";

export const metadata = { title: "What's new in v1.1 — CCDV-F" };

const OLD: Record<number, number> = { 1: 15, 2: 33, 3: 3, 4: 3, 5: 17, 6: 11, 7: 8, 8: 11 };

const GROUPS = [
  { kind: "new" as const, title: "Brand new — you have never studied these", cls: "border-accent/40" },
  { kind: "gone" as const, title: "Deleted — stop revising these", cls: "border-flag/40" },
  { kind: "deeper" as const, title: "Same topic, much deeper — re-read even if you knew it", cls: "border-warm/40" },
  { kind: "same" as const, title: "Still transferable from your v1.0 study", cls: "border-good/40" },
];

export default function WhatsNew() {
  return (
    <>
      <p className="eyebrow">v1.0 → v1.1</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">What actually changed</h1>
      <Bi
        hi={
          <>
            Tumne purana guide padha tha. Is page par sirf farak likha hai. Pehle yahi padho — baaki saari app
            maan kar chalti hai ki tumne yeh dekh liya.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          You studied the old guide. This page is only the difference. Read it first — everything else in this
          app assumes you have.
        </p>
      </Bi>

      <section className="mt-9">
        <h2 className="font-serif text-xl font-semibold">Weights, side by side</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-rule text-left">
                <th className="py-2 pr-3 font-medium">Domain</th>
                <th className="py-2 pr-3 text-right font-medium">v1.0</th>
                <th className="py-2 pr-3 text-right font-medium">v1.1</th>
                <th className="py-2 text-right font-medium">Move</th>
              </tr>
            </thead>
            <tbody>
              {DOMAINS.map((d) => {
                const delta = d.weight - OLD[d.num];
                return (
                  <tr key={d.slug} className="border-b border-rule/60">
                    <td className="py-2 pr-3">
                      <Link href={`/d/${d.slug}`} className="hover:text-accent">
                        {d.num}. {d.name}
                      </Link>
                    </td>
                    <td className="mono py-2 pr-3 text-right text-muted">{OLD[d.num]}%</td>
                    <td className="mono py-2 pr-3 text-right">{d.weight}%</td>
                    <td
                      className={`mono py-2 text-right ${
                        delta > 0 ? "text-good" : delta < 0 ? "text-flag" : "text-muted"
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta === 0 ? "—" : delta}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Bi
          hi={
            <>
              Domain 2 se 13 point gaye. Domain 3 aur 4, jinhe pehle lagbhag chhod sakte the, ab milke 18% hain.
            </>
          }
        >
          <p className="mt-3 text-[15px] text-muted">
            Domain 2 lost 13 points. Domains 3 and 4 — the two you could almost skip before — are now 18%
            between them.
          </p>
        </Bi>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold">The format changed too</h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <strong>53 → 70 questions</strong> (60 scored, 10 unscored) in the same 120 minutes. That is
            2 min 15 s → <strong>1 min 43 s</strong> per question.
          </li>
          <li>
            Items are now <strong>scenario-based</strong> — longer to read, and each one tells you how many
            answers to pick.
          </li>
          <li>
            New retake rules: 14 days, then 30, then 90. Four attempts per rolling 12 months.
          </li>
          <li>
            The score report now gives <strong>percent-correct per domain</strong>, not just a total.
          </li>
        </ul>
      </section>

      {GROUPS.map((g) => {
        const rows = CHANGES.filter((c) => c.kind === g.kind);
        if (!rows.length) return null;
        return (
          <section key={g.kind} className="mt-10">
            <h2 className="font-serif text-xl font-semibold">{g.title}</h2>
            <div className="mt-4 grid gap-3">
              {rows.map((c) => (
                <div key={c.label} className={`rounded border-l-4 border-y border-r border-rule ${g.cls} bg-surface p-4`}>
                  <p className="font-medium">{c.label}</p>
                  <p className="mt-1 text-[15px] text-muted">{c.detail}</p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <p className="mt-10 text-[15px]">
        Next: <Link href="/plan" className="text-accent underline">the 7-day plan</Link>, which puts the new
        material on day 1 and your two weak domains on days 2 and 3.
      </p>
    </>
  );
}
