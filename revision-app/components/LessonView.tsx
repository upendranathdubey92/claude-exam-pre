import type { HiLesson, Lesson } from "@/lib/lessons";
import { Bi, Pair, PairHead } from "./Hing";
import { Reveal } from "./Bits";

// The full CertSafari lesson for one subdomain, each English line paired with its own Hinglish line.
export function LessonView({ lesson, hi, id }: { lesson: Lesson; hi?: HiLesson; id: string }) {
  return (
    <div className="mt-8">
      <div className="rounded border border-accent/30 bg-surface p-4">
        <p className="eyebrow">What this lesson makes you able to do</p>
        {hi && <PairHead />}
        <ul className="mt-2 space-y-2">
          {lesson.objectives.map((o, i) => (
            <li key={i} className="flex gap-2.5 text-[15px]">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <Pair hi={hi?.objectives[i]} className="flex-1">
                {o}
              </Pair>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-rule pt-3">
          <Bi hi={lesson.hiIdea} className="mt-0">
            <p className="text-[15px]">
              <strong>The one idea:</strong> {lesson.idea}
            </p>
          </Bi>
        </div>
      </div>

      {lesson.sections.map((sec, i) => (
        <section key={i} className="mt-8">
          <h4 className="font-serif text-[17px] font-semibold text-ink">
            <span className="mono mr-2 text-xs text-muted">
              {id}.{i + 1}
            </span>
            {sec.h}
          </h4>
          {sec.hi && (
            <p className="hing sec-gist mt-2 rounded bg-warm/10 px-3 py-1.5 text-[14px] text-muted">
              <span className="eyebrow mr-2">Short mein</span>
              {sec.hi}
            </p>
          )}

          {hi && <PairHead />}
          <ul className="mt-2 space-y-2.5">
            {sec.points.map((p, j) => (
              <li key={j} className="flex gap-3 text-[15px]">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rule" />
                <Pair hi={hi?.sections[i]?.[j]} className="flex-1">
                  {p}
                </Pair>
              </li>
            ))}
          </ul>

          {/* Tables stay full width and English-only: half a column is too narrow to read them. */}
          {sec.table && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-[14px]">
                <thead>
                  <tr>
                    {sec.table.head.map((h, j) => (
                      <th
                        key={j}
                        className="eyebrow border border-rule bg-paper px-2.5 py-1.5 text-left align-bottom"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) => (
                        <td key={k} className="border border-rule px-2.5 py-1.5 align-top">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {lesson.traps.length > 0 && (
        <section className="mt-9">
          <h4 className="font-serif text-[17px] font-semibold">The lesson&apos;s own exam traps</h4>
          <div className="mt-3 grid gap-2.5">
            {lesson.traps.map((t, i) => (
              <div key={i} className="lesson-trap rounded border border-flag/30 bg-surface p-3.5">
                <Pair hi={hi?.traps[i]?.claim} className="text-[15px] italic text-muted">
                  &ldquo;{t.claim}&rdquo;
                </Pair>
                <Pair hi={hi?.traps[i]?.truth} className="mt-1.5 text-[15px]">
                  <span className="flex items-start gap-2">
                    <span className="mono mt-0.5 shrink-0 rounded border border-flag/50 px-1.5 py-0.5 text-[10px] text-flag">
                      NO
                    </span>
                    <span>{t.truth}</span>
                  </span>
                </Pair>
              </div>
            ))}
          </div>
        </section>
      )}

      {lesson.checks.length > 0 && (
        <section className="mt-9">
          <h4 className="font-serif text-[17px] font-semibold">
            Checkpoint questions{" "}
            <span className="mono text-xs font-normal text-muted">
              {lesson.checks.length} &middot; click to reveal
            </span>
          </h4>
          <div className="mt-1 rounded border border-rule bg-surface px-4">
            {lesson.checks.map((c, i) => (
              <Reveal key={i} q={c.q} a={c.a} hiQ={hi?.checks[i]?.q} hiA={hi?.checks[i]?.a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
