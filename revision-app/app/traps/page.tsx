import Link from "next/link";
import { DOMAINS } from "@/lib/exam";
import { TrapCard } from "@/components/Bits";
import { Bi } from "@/components/Hing";
import { hiSummaryFor } from "@/lib/lessons";

export const metadata = { title: "Traps — CCDV-F v1.1" };

export default function Traps() {
  const total = DOMAINS.flatMap((d) => d.subs).flatMap((s) => s.traps).length;

  return (
    <>
      <p className="eyebrow">{total} traps across 8 domains</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Traps</h1>
      <Bi
        hi={
          <>
            Har wo baat jo sahi lagti hai par hai nahi. Scenario questions inhi se bante hain — exam se ek din
            pehle ek baar poora padh lena, kisi ek domain ko dobara padhne se zyada faayda dega.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Every statement that sounds right and is not. Scenario questions are built out of these — one pass
          the day before the exam is worth more than a whole domain re-read.
        </p>
      </Bi>

      {DOMAINS.map((d) => (
        <section key={d.slug} className="mt-10">
          <h2 className="font-serif text-xl font-semibold">
            <Link href={`/d/${d.slug}`} className="hover:text-accent">
              {d.num}. {d.name}
            </Link>
            <span className="mono ml-2 text-xs text-muted">{d.weight}%</span>
          </h2>
          {d.subs.map((s) => (
            <div key={s.id} className="mt-4">
              <p className="eyebrow">
                {s.id} {s.title}
              </p>
              <div className="mt-2 grid gap-3">
                {s.traps.map((t, i) => (
                  <TrapCard
                    key={i}
                    {...t}
                    hiClaim={hiSummaryFor(s.id)?.traps[i]?.claim}
                    hiTruth={hiSummaryFor(s.id)?.traps[i]?.truth}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
