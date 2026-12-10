import { DOMAINS } from "@/lib/exam";
import { hiFor, hiSummaryFor, lessonFor } from "@/lib/lessons";
import Drill, { type Item } from "@/components/Drill";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Drill — CCDV-F v1.1" };

export default function DrillPage() {
  // Short drills from exam.ts plus every lesson checkpoint, each with its Hinglish when present.
  const drills: Item[] = DOMAINS.flatMap((dom) =>
    dom.subs.flatMap((s) =>
      s.drills.map((d, i) => ({
        q: d.q,
        a: d.a,
        domain: dom.num,
        domainName: dom.name,
        sub: `${s.id} ${s.title}`,
        kind: "Drill" as const,
        hiQ: hiSummaryFor(s.id)?.drills[i]?.q,
        hiA: hiSummaryFor(s.id)?.drills[i]?.a,
      })),
    ),
  );
  const checks: Item[] = DOMAINS.flatMap((dom) =>
    dom.subs.flatMap((s) =>
      (lessonFor(s.id)?.checks ?? []).map((c, i) => ({
        q: c.q,
        a: c.a,
        domain: dom.num,
        domainName: dom.name,
        sub: `${s.id} ${s.title}`,
        kind: "Checkpoint" as const,
        hiQ: hiFor(s.id)?.checks[i]?.q,
        hiA: hiFor(s.id)?.checks[i]?.a,
      })),
    ),
  );
  const items = [...drills, ...checks];

  return (
    <>
      <p className="eyebrow">Self-test</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Drill</h1>
      <Bi
        hi={
          <>
            Saare 24 subdomains ke sawaal — chhote drills aur har lesson ke checkpoint questions — shuffle karke. Pehle dimaag me jawab socho, phir reveal karo. Har
            sawaal 1 min 43 s se kam me — asli exam ki yahi speed hai.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Every question from all 24 subdomains — the short drills and each lesson&apos;s checkpoint questions —
          shuffled. Answer in your head first, then reveal. Aim for
          under 1 min 43 s each — that is the real exam pace.
        </p>
      </Bi>

      <div className="mt-8">
        <Drill items={items} domains={DOMAINS.map((d) => ({ num: d.num, name: d.name }))} />
      </div>
    </>
  );
}
