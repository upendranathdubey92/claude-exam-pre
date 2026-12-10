import Link from "next/link";
import { DEEP } from "@/lib/deep";
import { DOMAINS } from "@/lib/exam";

export const metadata = { title: "Full notes — CCDV-F Prep" };

export default function DeepIndex() {
  const done = DEEP.slice().sort((a, b) => b.weight - a.weight);
  const doneSlugs = new Set(done.map((d) => d.slug));
  const pending = DOMAINS.filter((d) => !doneSlugs.has(d.slug)).sort((a, b) => b.weight - a.weight);
  const covered = done.reduce((n, d) => n + d.weight, 0);

  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">Full notes, domain by domain</div>
        <h1 className="text-4xl font-semibold leading-tight">
          Every domain, the way Domain 3 is written
        </h1>
        <p className="max-w-[64ch] text-lg text-muted">
          Diagram first, then the same explanation twice &mdash; simple English and Hinglish &mdash; then the
          lesson&rsquo;s own traps, every checkpoint question, and ten lines to memorise. Written from the 25
          CertSafari lessons, in exam-weight order.
        </p>
        <p className="max-w-[64ch] text-lg text-muted">
          Pehle diagram, phir wahi baat do baar &mdash; saral English aur Hinglish &mdash; phir lesson ke apne
          traps, saare checkpoint questions, aur das lines yaad karne ke liye. Exam ke weight ke order me.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          Ready to read &mdash; {covered.toFixed(1)}% of the paper
        </h2>
        <ul className="flex flex-col gap-3">
          {done.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/deep/${d.slug}`}
                className="flex flex-col gap-1 border border-rule bg-surface p-4 hover:border-modely"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="mono text-[11px] uppercase tracking-wider text-muted">
                    domain {d.num} · lessons {d.lessons}
                  </span>
                  <span className="mono text-[11px] text-modely">{d.weight}%</span>
                  <span className="mono text-[11px] text-muted">~{d.items} items</span>
                </div>
                <span className="text-lg font-medium">{d.name}</span>
                <span className="max-w-[70ch] text-sm text-muted">{d.headline.en}</span>
                <span className="mono text-[11px] text-muted">
                  {d.sections.length} sections · {d.sections.filter((s) => s.diagram).length} diagrams ·{" "}
                  {d.checkpoints.length} checkpoints
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {pending.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Still being written</h2>
          <p className="max-w-[62ch] text-muted">
            These have the one-page summary, the diagram and the drills already &mdash; the full notes are
            still coming. Inke summary, diagram aur drills pehle se hain; poore notes abhi ban rahe hain.
          </p>
          <ul className="flex flex-col gap-2">
            {pending.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/domains/${d.slug}`}
                  className="flex flex-wrap items-baseline gap-3 border-l-2 border-rule py-1 pl-4 hover:border-codey"
                >
                  <span className="mono text-[11px] uppercase tracking-wider text-muted">
                    domain {d.num}
                  </span>
                  <span className="mono text-[11px] text-codey">{d.weight}%</span>
                  <span className="text-[15px]">{d.name}</span>
                  <span className="mono text-[11px] text-muted">summary &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
