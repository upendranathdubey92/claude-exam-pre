import Link from "next/link";
import { DAYS } from "@/lib/plan";
import { EXAM } from "@/lib/exam";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Study plan — CCDV-F v1.1" };

export default function Plan() {
  return (
    <>
      <p className="eyebrow">{DAYS.length} days · about {DAYS[0].hours} a day · no fixed dates</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Study plan</h1>
      <Bi
        hi={
          <>
            Koi taareekh nahi — Day 1 jis din shuru karo wahi hai. Domain 1 ho chuka hai, isliye bache hue
            saat domains ek din me ek, weight ke hisaab se: sabse bhaari pehle. Aakhri teen din sirf dohrai
            aur do timed papers hain.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          No calendar dates — Day 1 is whichever day you start. Domain 1 is already done, so the seven
          remaining domains get one day each, ordered by weight with the heaviest first. The last three days
          are consolidation and two timed papers.
        </p>
      </Bi>

      <div className="mt-6 rounded border border-accent/30 bg-surface p-4">
        <p className="eyebrow">Where you stand</p>
        <Bi
          className="mt-2"
          hi={
            <>
              Domain 1 (17%) ho gaya. Bache hue 83% ka plan neeche hai. Exam abhi book nahi hua — plan khatam
              hone se pehle slot le lena, kyunki 24 ghante pehle tak hi cancel ya reschedule hota hai.
            </>
          }
        >
          <p className="text-[15px]">
            <strong>Domain 1 — Agents and Workflows (17%) is done.</strong> The{" "}
            <strong>83%</strong> still to cover is what this plan walks through. The exam is not booked yet;
            book it before the plan ends, because cancelling or rescheduling only works up to 24 hours
            before.
          </p>
        </Bi>
      </div>

      <div className="mt-9 space-y-6">
        {DAYS.map((d) => (
          <section key={d.n} className="rounded border border-rule bg-surface p-5">
            <Bi
              hi={
                <>{d.hiTitle}</>
              }
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="mono text-xs text-accent">{d.label.toUpperCase()}</span>
                <h2 className="font-serif text-xl font-semibold">{d.title}</h2>
                <span className="mono ml-auto text-xs text-muted">
                  {d.focus} · {d.hours}
                </span>
              </div>
            </Bi>
            <ol className="mt-4 space-y-4">
              {d.blocks.map((b, i) => (
                <li key={i} className="flex gap-4">
                  <span className="mono mt-0.5 w-12 shrink-0 text-xs text-muted">{b.mins}m</span>
                  <div>
                    <p className="text-[15px] font-medium">{b.what}</p>
                    <p className="mt-0.5 text-[14px] text-muted">{b.why}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded border border-flag/30 bg-surface p-5">
        <h2 className="font-serif text-xl font-semibold">Exam day, whenever you book it</h2>
        <Bi
          hi={
            <>
              System check ek din pehle kar lo. ID naam se match karni chahiye. Speed: {EXAM.paceLabel}. Do minute
              se zyada lage to flag karke aage badho. Har sawaal batata hai kitne answers chunne hain — options se
              pehle wo line padho.
            </>
          }
        >
          <ul className="mt-3 space-y-2 text-[15px]">
            <li>Run the OnVUE system check the day before, not on the morning.</li>
            <li>Photo ID matching your Partner Academy name. A clear desk and a closed door.</li>
            <li>
              Pace: {EXAM.paceLabel}. If an item takes more than two minutes, flag it and move on. Ten slow
              items cost you twenty fast ones.
            </li>
            <li>Each item tells you how many answers to pick. Read that line before the options.</li>
            <li>Last read-through: <Link href="/cheat" className="text-accent underline">the cheat sheet</Link>, nothing else.</li>
          </ul>
        </Bi>
      </section>
    </>
  );
}
