"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOMAINS } from "@/lib/exam";
import { StatusDot, useStatuses } from "./Bits";

/** Short labels so eight chips fit on one line. Presentation only, not exam data. */
const SHORT: Record<number, string> = {
  1: "Agents",
  2: "Applications",
  3: "Claude Code",
  4: "Eval",
  5: "Models",
  6: "Prompts",
  7: "Security",
  8: "Tools",
};

const SLUGS = DOMAINS.map((d) => d.slug);

export function DomainBar() {
  const path = usePathname();
  const statuses = useStatuses(SLUGS);
  const done = statuses.filter((s) => s === "done").length;
  const doing = statuses.filter((s) => s === "doing").length;
  const weightDone = DOMAINS.reduce(
    (n, d, i) => (statuses[i] === "done" ? n + d.weight : n),
    0,
  );

  return (
    <div className="border-b border-rule bg-surface">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-1.5 px-4 py-2.5">
        {DOMAINS.map((d, i) => {
          const active = path === `/d/${d.slug}`;
          const s = statuses[i];
          return (
            <Link
              key={d.slug}
              href={`/d/${d.slug}`}
              aria-current={active ? "page" : undefined}
              title={`${d.num}. ${d.name} — ${d.weight}%, about ${d.items} scored items`}
              className={`flex items-center gap-1.5 rounded border px-2 py-1 text-xs transition-colors ${
                active
                  ? "border-accent bg-paper text-accent"
                  : s === "done"
                    ? "border-good/40 text-muted hover:text-ink"
                    : "border-rule text-muted hover:text-ink"
              }`}
            >
              <StatusDot slug={d.slug} />
              <span className="mono font-medium">D{d.num}</span>
              <span className="hidden sm:inline">{SHORT[d.num]}</span>
              <span className="mono text-[10px] opacity-70">{d.weight}%</span>
              {d.weak && <span className="mono text-[10px] text-flag">weak</span>}
            </Link>
          );
        })}

        <p className="mono ml-auto text-[11px] text-muted">
          <span className={done === DOMAINS.length ? "text-good" : undefined}>
            {done}/{DOMAINS.length} done
          </span>
          {doing > 0 && <span className="text-warm"> · {doing} in progress</span>}
          <span> · {weightDone}% of the paper</span>
        </p>
      </div>
    </div>
  );
}
