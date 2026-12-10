"use client";

import { useMemo, useState } from "react";

export type Item = {
  q: string;
  a: string;
  domain: number;
  domainName: string;
  sub: string;
  // "Drill" = short recall question, "Checkpoint" = from the full lesson
  kind: "Drill" | "Checkpoint";
  hiQ?: string;
  hiA?: string;
};

/** Fisher–Yates with a seed so a reshuffle is reproducible within a session. */
function shuffle<T>(arr: T[], seed: number) {
  const out = [...arr];
  let s = seed || 1;
  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default function Drill({ items, domains }: { items: Item[]; domains: { num: number; name: string }[] }) {
  const [filter, setFilter] = useState<number | "all" | "weak">("all");
  const [seed, setSeed] = useState(7);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [got, setGot] = useState<Record<number, boolean>>({});

  const pool = useMemo(() => {
    const base =
      filter === "all"
        ? items
        : filter === "weak"
          ? items.filter((x) => x.domain === 1 || x.domain === 2)
          : items.filter((x) => x.domain === filter);
    return shuffle(base, seed);
  }, [items, filter, seed]);

  const current = pool[i];
  const right = Object.values(got).filter(Boolean).length;
  const answered = Object.keys(got).length;

  const reset = (next: typeof filter) => {
    setFilter(next);
    setI(0);
    setShown(false);
    setGot({});
  };

  const mark = (ok: boolean) => {
    setGot((g) => ({ ...g, [i]: ok }));
    if (i + 1 < pool.length) {
      setI(i + 1);
      setShown(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => reset("all")}
          className={`rounded border px-3 py-1 text-sm ${filter === "all" ? "border-accent text-accent" : "border-rule text-muted"}`}
        >
          All ({items.length})
        </button>
        <button
          type="button"
          onClick={() => reset("weak")}
          className={`rounded border px-3 py-1 text-sm ${filter === "weak" ? "border-flag text-flag" : "border-rule text-muted"}`}
        >
          Weak: D1 + D2
        </button>
        {domains.map((d) => (
          <button
            key={d.num}
            type="button"
            onClick={() => reset(d.num)}
            className={`rounded border px-3 py-1 text-sm ${filter === d.num ? "border-accent text-accent" : "border-rule text-muted"}`}
          >
            D{d.num}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setI(0);
            setShown(false);
            setGot({});
          }}
          className="ml-auto rounded border border-rule px-3 py-1 text-sm text-muted hover:text-ink"
        >
          Reshuffle
        </button>
      </div>

      {!current ? (
        <p className="mt-8 text-muted">No questions in that filter.</p>
      ) : (
        <>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-1.5 grow rounded-sm bg-raised" aria-hidden>
              <span
                className="block h-1.5 rounded-sm bg-accent"
                style={{ width: `${((i + 1) / pool.length) * 100}%` }}
              />
            </span>
            <span className="mono shrink-0 text-xs text-muted">
              {i + 1} / {pool.length}
            </span>
          </div>

          <article className="mt-5 rounded border border-rule bg-surface p-6">
            <p className="eyebrow">
              D{current.domain} {current.domainName} · {current.sub} ·{" "}
              <span className="drill-kind">{current.kind}</span>
            </p>
            <p className="mt-3 text-lg">{current.q}</p>
            {current.hiQ && <p className="hing drill-hiq mt-1.5 text-[15px] text-muted">{current.hiQ}</p>}

            {shown ? (
              <>
                <div
                  className={`mt-5 border-t border-rule pt-4 text-[15px] text-muted ${current.hiA ? "grid gap-x-7 gap-y-2 md:grid-cols-2" : ""}`}
                >
                  <p className="drill-en">{current.a}</p>
                  {current.hiA && <p className="hing drill-hia border-l-2 border-warm/40 pl-3.5">{current.hiA}</p>}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => mark(true)}
                    className="rounded border border-good/50 px-4 py-2 text-sm text-good"
                  >
                    I had it
                  </button>
                  <button
                    type="button"
                    onClick={() => mark(false)}
                    className="rounded border border-flag/50 px-4 py-2 text-sm text-flag"
                  >
                    I did not
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShown(true)}
                className="mt-5 rounded bg-accent px-4 py-2 text-sm font-medium text-paper"
              >
                Show the answer
              </button>
            )}
          </article>

          <div className="mt-4 flex items-center justify-between text-sm text-muted">
            <button
              type="button"
              onClick={() => {
                setI(Math.max(0, i - 1));
                setShown(false);
              }}
              disabled={i === 0}
              className="disabled:opacity-40"
            >
              ← Back
            </button>
            <span className="mono text-xs">
              {answered > 0 ? `${right} / ${answered} right` : "answer to start scoring"}
            </span>
            <button
              type="button"
              onClick={() => {
                setI(Math.min(pool.length - 1, i + 1));
                setShown(false);
              }}
              disabled={i >= pool.length - 1}
              className="disabled:opacity-40"
            >
              Skip →
            </button>
          </div>
        </>
      )}
    </>
  );
}
