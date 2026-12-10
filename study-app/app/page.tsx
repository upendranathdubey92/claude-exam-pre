import Link from "next/link";
import Board from "@/components/Board";
import WeightChart from "@/components/WeightChart";
import { EXAM, DOMAINS } from "@/lib/exam";

const facts = [
  { k: "items", v: String(EXAM.items) },
  { k: "minutes", v: String(EXAM.minutes) },
  { k: "cut score", v: `${EXAM.cut} / ${EXAM.scaleHigh}` },
  { k: "fee", v: EXAM.fee },
  { k: "validity", v: EXAM.validity },
  { k: "guide", v: EXAM.guideVersion },
];

export default function Home() {
  const totalHours = DOMAINS.reduce((a, d) => a + d.hours, 0);

  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col gap-5">
        <div className="eyebrow">{EXAM.name}</div>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Eight domains, in the order worth studying them
        </h1>
        <p className="max-w-[60ch] text-lg text-muted">
          Every subdomain from the official blueprint, each one diagrammed, weighted and sorted four ways &mdash;
          by teaching order, by weight in both directions, and by marks per hour of study.
        </p>
        <dl className="flex flex-wrap gap-2">
          {facts.map((f) => (
            <div key={f.k} className="mono flex gap-2 border border-rule px-3 py-1.5 text-xs">
              <dt className="text-muted">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-[66ch] text-sm text-muted">
          {EXAM.format}. {EXAM.delivery}. Scoring is scaled, so {EXAM.cut} is <b>not</b> &ldquo;72% correct&rdquo;
          &mdash; treat 80% on untimed practice as the go/no-go line. The score report shows percent-correct per
          domain, but only the total decides pass or fail.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Where the {EXAM.items} items come from</h2>
        <p className="max-w-[66ch] text-muted">
          Applications and Integration is a third of the exam on its own. The two smallest domains are three items
          between them. Study in weight order, not in the order a course lists its lessons.
        </p>
        <WeightChart />
      </section>

      <Board />

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">If the week is shorter than that</h2>
        <ul className="flex max-w-[66ch] list-disc flex-col gap-2 pl-5">
          <li>
            <b>Two evenings:</b> Applications and Integration end to end (33.1%), then Model Selection (16.8%) plus
            Agents (14.7%). That is 65% of the exam.
          </li>
          <li>
            <b>One evening:</b> Applications and Integration only, and read every other domain&rsquo;s blueprint
            skill description aloud &mdash; several items are written straight off that wording.
          </li>
          <li>
            <b>The full pass</b> is about {totalHours} hours of focused work, laid out day by day on the{" "}
            <Link href="/plan" className="text-modely underline underline-offset-4">
              7-day plan
            </Link>
            .
          </li>
        </ul>
      </section>
    </div>
  );
}
