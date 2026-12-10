import Link from "next/link";
import { PLAN, DOMAINS, EXAM } from "@/lib/exam";

export const metadata = { title: "7-day plan — CCDV-F Prep" };

export default function PlanPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">Seven days</div>
        <h1 className="text-4xl font-semibold leading-tight">The plan, weighted by the blueprint</h1>
        <p className="max-w-[62ch] text-lg text-muted">
          Two to three hours a day, foundations first, the biggest domain given two full days. Every day ends with
          practice questions in that day&rsquo;s domain &mdash; the questions are the study method, not the check
          at the end of it.
        </p>
      </header>

      <ol className="flex flex-col gap-4">
        {PLAN.map((p) => (
          <li key={p.day} className="border border-rule bg-surface">
            <div className="flex flex-col gap-4 p-5 sm:flex-row">
              <div className="shrink-0 sm:w-32">
                <div className="mono text-sm">{p.day}</div>
                <div className="mono text-xs text-muted">{p.date}</div>
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <h2 className="text-lg font-semibold">{p.title}</h2>
                <div className="flex flex-wrap gap-2">
                  {p.domains.map((slug) => {
                    const d = DOMAINS.find((x) => x.slug === slug)!;
                    return (
                      <Link
                        key={slug}
                        href={`/domains/${slug}`}
                        className="mono border border-rule px-2.5 py-1 text-[11px] text-muted hover:text-modely"
                      >
                        {d.short} · {d.weight}%
                      </Link>
                    );
                  })}
                </div>
                <p className="max-w-[66ch] text-[15px]">{p.work}</p>
                <p className="max-w-[66ch] text-sm text-muted">
                  <span className="mono text-xs uppercase tracking-wider text-modely">done when · </span>
                  {p.done}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Exam-day logistics</h2>
        <ul className="flex max-w-[68ch] list-disc flex-col gap-2 pl-5 text-[15px]">
          <li>
            Registration runs through the Anthropic Partner Academy, then Pearson VUE for scheduling. Cancel or
            reschedule up to 24 hours before; inside that window the fee is forfeit.
          </li>
          <li>
            Government photo ID, name matching the registration exactly. Clear desk, no phone, no watch, no notes.
          </li>
          <li>{EXAM.retakes}</li>
          <li>{EXAM.renewal}</li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Build one thing before you sit it</h2>
        <p className="max-w-[66ch] text-muted">
          The guide says it outright: build and operate at least one Claude application that exercises the API,
          integrates one or more tools, applies basic prompt and context engineering, and includes simple security
          and evaluation practice. The scenario items are recognisable mostly to people who have shipped something.
        </p>
        <ul className="flex max-w-[66ch] list-disc flex-col gap-2 pl-5 text-[15px]">
          <li>A CLI that calls the Messages API with streaming and a real tool loop.</li>
          <li>One tool that fails on purpose, so you write the error path.</li>
          <li>A hook or guardrail that blocks a destructive action.</li>
          <li>A batch job for the non-urgent half of the work.</li>
          <li>Ten eval cases with expected outputs, run before and after a prompt change.</li>
        </ul>
      </section>
    </div>
  );
}
