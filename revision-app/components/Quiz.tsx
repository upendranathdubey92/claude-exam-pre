"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { PASS, type QuizQ } from "@/lib/quiz";

type Run = { order: number[]; ans: Record<number, string>; flag: Record<number, true>; cur: number; done: boolean };
type View = "start" | "exam" | "result";

function load(KEY: string, bank: QuizQ[]): Run | null {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) || "null") as Run | null;
    if (!r || !Array.isArray(r.order) || !r.order.length || !r.order.every((n) => bank.some((q) => q.n === n))) return null;
    return { ...r, flag: r.flag ?? {}, cur: Math.min(r.cur ?? 0, r.order.length - 1) };
  } catch {
    return null;
  }
}
function save(KEY: string, r: Run | null) {
  try {
    if (r) localStorage.setItem(KEY, JSON.stringify(r));
    else localStorage.removeItem(KEY);
  } catch {}
}
const shuffle = <T,>(a: T[]) => {
  const o = [...a];
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [o[i], o[j]] = [o[j], o[i]];
  }
  return o;
};

// Renders `backticks` as inline code; newlines are kept by whitespace-pre-line on the parent.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((p, i) =>
        i % 2 ? (
          <code key={i} className="mono rounded bg-raised px-1 text-[0.9em]">
            {p}
          </code>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

function Why({ q }: { q: QuizQ }) {
  return (
    <div className={`grid gap-x-7 gap-y-3 text-[15px] ${q.hi ? "md:grid-cols-2" : ""}`}>
      <p className="quiz-why whitespace-pre-line">
        <b className="text-ink">Why: </b>
        <Rich text={q.en.x} />
      </p>
      {q.hi && (
        <p className="hing quiz-kyun whitespace-pre-line border-l-2 border-warm/40 pl-3.5 text-muted">
          <b className="text-ink">Kyun: </b>
          <Rich text={q.hi.x} />
        </p>
      )}
    </div>
  );
}

export default function Quiz({ bank, storeKey, group }: { bank: QuizQ[]; storeKey: string; group: string }) {
  const KEY = storeKey;
  const byN = useMemo(() => new Map(bank.map((q) => [q.n, q])), [bank]);
  const domains = useMemo(() => [...new Set(bank.map((q) => q.d))], [bank]);
  const [view, setView] = useState<View>("start");
  const [run, setRun] = useState<Run | null>(null);
  const [saved, setSaved] = useState(false);
  const [dom, setDom] = useState("");
  const [shuf, setShuf] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const [filter, setFilter] = useState<"all" | "wrong" | "skip" | "flag">("all");
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    const r = load(KEY, bank);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    if (r) setSaved(true);
  }, [bank, KEY]);

  const update = (r: Run) => {
    setRun(r);
    save(KEY, r);
  };
  const begin = (nums?: number[]) => {
    let list = nums ?? bank.filter((q) => !dom || q.d === dom).map((q) => q.n);
    if (shuf) list = shuffle(list);
    update({ order: list, ans: {}, flag: {}, cur: 0, done: false });
    setSel([]);
    setView("exam");
    window.scrollTo(0, 0);
  };
  const resume = () => {
    const r = load(KEY, bank);
    if (!r) return setSaved(false);
    setRun(r);
    setView(r.done ? "result" : "exam");
  };

  if (view === "start" || !run) {
    return (
      <section className="rounded border border-rule bg-surface p-6">
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="border-t-2 border-accent pt-2">
            <b className="block font-serif text-3xl">{bank.length}</b>
            <span className="text-sm text-muted">questions</span>
          </div>
          <div className="border-t-2 border-accent pt-2">
            <b className="block font-serif text-3xl">{Math.round(PASS * 100)}%</b>
            <span className="text-sm text-muted">to pass ({Math.ceil(bank.length * PASS)} correct)</span>
          </div>
          <div className="border-t-2 border-accent pt-2">
            <b className="block font-serif text-3xl">{domains.length}</b>
            <span className="text-sm text-muted">{group}</span>
          </div>
        </div>

        <label className="mt-6 block text-sm text-muted" htmlFor="quiz-dom">
          Questions
        </label>
        <select
          id="quiz-dom"
          value={dom}
          onChange={(e) => setDom(e.target.value)}
          className="mt-1 rounded border border-rule bg-surface px-3 py-2 text-sm"
        >
          <option value="">All {group} ({bank.length})</option>
          {domains.map((d, i) => (
            <option key={d} value={d}>
              {group === "domains" ? `D${i + 1} ` : ""}{d} ({bank.filter((q) => q.d === d).length})
            </option>
          ))}
        </select>

        <p className="mt-4 text-sm text-muted">Question order</p>
        <div className="mt-1 flex gap-2">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              onClick={() => setShuf(v)}
              className={`rounded border px-3 py-1 text-sm ${shuf === v ? "border-accent text-accent" : "border-rule text-muted"}`}
            >
              {v ? "Shuffled" : "In order"}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => begin()} className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper">
            Start quiz
          </button>
          {saved && (
            <button type="button" onClick={resume} className="rounded border border-rule px-4 py-2 text-sm">
              Continue where I left off
            </button>
          )}
        </div>
      </section>
    );
  }

  const isRight = (q: QuizQ, a?: string) => a === q.a;
  const total = run.order.length;
  const answered = run.order.filter((n) => run.ans[n]).length;
  const right = run.order.filter((n) => isRight(byN.get(n)!, run.ans[n])).length;

  if (view === "result") {
    const skip = total - answered;
    const pct = Math.round((right / total) * 100);
    const pass = right / total >= PASS;
    const D: Record<string, [number, number]> = {};
    run.order.forEach((n) => {
      const q = byN.get(n)!;
      D[q.d] ??= [0, 0];
      D[q.d][1]++;
      if (isRight(q, run.ans[n])) D[q.d][0]++;
    });
    const items = run.order
      .map((n, i) => ({ n, i, q: byN.get(n)!, a: run.ans[n] }))
      .filter(({ n, q, a }) =>
        filter === "wrong" ? a && !isRight(q, a) : filter === "skip" ? !a : filter === "flag" ? run.flag[n] : true,
      );
    const wrongNums = run.order.filter((n) => !isRight(byN.get(n)!, run.ans[n]));

    return (
      <>
        <section className="rounded border border-rule bg-surface p-6">
          <span className={`rounded px-2 py-0.5 text-xs font-medium text-paper ${pass ? "bg-good" : "bg-flag"}`}>
            {pass ? "Passed" : "Below pass mark"}
          </span>
          <h2 className="quiz-score mt-3 font-serif text-3xl font-semibold">
            {pct}% — {right} of {total} correct
          </h2>
          <p className="mt-2 text-muted">
            {pass
              ? "Well done. Check the review below for any you guessed."
              : `You need ${Math.ceil(total * PASS)} correct to pass. Review the wrong ones, then retry just those.`}
          </p>
          <p className="mono mt-3 text-sm text-muted">
            {right} correct · {answered - right} wrong · {skip} not answered
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={!wrongNums.length}
              onClick={() => begin(wrongNums)}
              className="rounded bg-accent px-4 py-2 text-sm font-medium text-paper disabled:opacity-40"
            >
              Retry wrong ones ({wrongNums.length})
            </button>
            <button
              type="button"
              onClick={() => {
                save(KEY, null);
                setRun(null);
                setSaved(false);
                setView("start");
              }}
              className="rounded border border-rule px-4 py-2 text-sm"
            >
              Start again
            </button>
          </div>
        </section>

        <section className="mt-6 rounded border border-rule bg-surface p-6">
          <h3 className="font-serif text-xl font-semibold">Score by {group === "domains" ? "domain" : "topic"}</h3>
          {Object.entries(D).map(([d, [r, t]]) => (
            <div key={d} className="grid grid-cols-[minmax(0,14rem)_1fr_3rem] items-center gap-3 border-b border-rule py-2 text-sm">
              <span>{d}</span>
              <span className="h-2 rounded-sm bg-raised">
                <span className={`block h-2 rounded-sm ${r / t >= PASS ? "bg-good" : "bg-flag"}`} style={{ width: `${(r / t) * 100}%` }} />
              </span>
              <b className="mono text-right">
                {r}/{t}
              </b>
            </div>
          ))}
        </section>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <h3 className="mr-auto font-serif text-xl font-semibold">Review</h3>
          {(["all", "wrong", "skip", "flag"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded border px-3 py-1 text-sm ${filter === f ? "border-accent text-accent" : "border-rule text-muted"}`}
            >
              {{ all: "All", wrong: "Wrong", skip: "Not answered", flag: "Flagged" }[f]}
            </button>
          ))}
        </div>
        {items.length ? (
          items.map(({ n, i, q, a }) => (
            <article key={n} className="quiz-review mt-4 rounded border border-rule bg-surface p-5">
              <p className="eyebrow">
                Question {i + 1} · Q{q.id} · {q.d}
                {q.m ? " · Choose two" : ""} · {!a ? "Not answered" : isRight(q, a) ? "Correct" : "Wrong"}
              </p>
              <p className="mt-2 whitespace-pre-line font-medium">
                <Rich text={q.en.q} />
              </p>
              {q.hi && (
                <p className="hing mt-1 text-[15px] text-muted">
                  <Rich text={q.hi.q} />
                </p>
              )}
              <div className="mt-3 space-y-1.5">
                {Object.entries(q.en.o).map(([k, t]) => {
                  const c = q.a.includes(k);
                  const x = !!a?.includes(k) && !c;
                  return (
                    <div
                      key={k}
                      className={`flex gap-3 rounded px-3 py-2 text-[15px] ${c ? "bg-good/10" : x ? "bg-flag/10" : ""}`}
                    >
                      <b className="mono w-4 shrink-0">{k}</b>
                      <span className="grow">
                        <Rich text={t} />
                      </span>
                      {c && <em className="shrink-0 text-xs font-semibold not-italic text-good">Correct</em>}
                      {x && <em className="shrink-0 text-xs font-semibold not-italic text-flag">Your answer</em>}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 border-t border-rule pt-4">
                <Why q={q} />
              </div>
            </article>
          ))
        ) : (
          <p className="mt-4 text-muted">Nothing here.</p>
        )}
      </>
    );
  }

  const n = run.order[run.cur];
  const q = byN.get(n)!;
  const a = run.ans[n];
  const need = q.a.length;
  const go = (i: number) => {
    if (i < 0 || i >= total) return;
    update({ ...run, cur: i });
    setSel([]);
  };
  const commit = (ans: string) => {
    update({ ...run, ans: { ...run.ans, [n]: ans } });
    setSel([]);
  };
  const pick = (k: string) => {
    if (a) return;
    if (!q.m) return commit(k);
    setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : s.length < need ? [...s, k] : [...s.slice(1), k]));
  };
  const finish = () => {
    update({ ...run, done: true });
    setAsk(false);
    setFilter("all");
    setView("result");
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="flex items-center gap-3">
        <span className="h-1.5 grow rounded-sm bg-raised" aria-hidden>
          <span className="block h-1.5 rounded-sm bg-accent" style={{ width: `${(answered / total) * 100}%` }} />
        </span>
        <span className="mono shrink-0 text-xs text-muted">
          {answered}/{total} answered · {right} correct
        </span>
      </div>

      <article className="mt-5 rounded border border-rule bg-surface p-6">
        <p className="eyebrow">
          Question {run.cur + 1} of {total} · Q{q.id} · {q.d}
          {q.m && <span className="text-warm"> · Choose two</span>}
        </p>
        <p className="quiz-q mt-3 whitespace-pre-line text-lg">
          <Rich text={q.en.q} />
        </p>
        {q.hi && (
          <p className="hing quiz-hiq mt-1.5 text-[15px] text-muted">
            <Rich text={q.hi.q} />
          </p>
        )}

        <div className="mt-5 space-y-2.5" role="group" aria-label="Options">
          {Object.entries(q.en.o).map(([k, t]) => {
            const mine = !!a?.includes(k);
            const c = !!a && q.a.includes(k);
            const x = mine && !c;
            const on = !a && sel.includes(k);
            return (
              <button
                key={k}
                type="button"
                data-k={k}
                disabled={!!a}
                onClick={() => pick(k)}
                aria-pressed={on || mine}
                className={`quiz-opt flex w-full gap-3 rounded border px-4 py-3 text-left text-[15px] transition-colors ${
                  c
                    ? "border-good bg-good/10"
                    : x
                      ? "border-flag bg-flag/10"
                      : on
                        ? "border-accent bg-accent/10"
                        : a
                          ? "border-rule opacity-60"
                          : "border-rule hover:border-muted"
                }`}
              >
                <b className={`mono grid h-6 w-6 shrink-0 place-items-center border text-xs ${q.m ? "rounded" : "rounded-full"}`}>{k}</b>
                <span className="grow">
                  <Rich text={t} />
                  {c && (
                    <em className="mt-1 block text-xs font-semibold not-italic text-good">
                      {mine ? "✓ Your answer — correct" : "✓ Correct answer"}
                    </em>
                  )}
                  {x && <em className="mt-1 block text-xs font-semibold not-italic text-flag">✗ Your answer</em>}
                </span>
              </button>
            );
          })}
        </div>

        {q.m && !a && (
          <button
            type="button"
            disabled={sel.length !== need}
            onClick={() => commit([...sel].sort().join(""))}
            className="quiz-check mt-4 w-full rounded bg-accent px-4 py-2 text-sm font-medium text-paper disabled:opacity-40"
          >
            {sel.length === need ? "Check answer" : `Select ${need - sel.length} more`}
          </button>
        )}

        {a && (
          <div className="quiz-fb mt-5 border-t border-rule pt-4">
            <p className={`mb-3 font-semibold ${isRight(q, a) ? "text-good" : "text-flag"}`}>
              {isRight(q, a) ? "✓ Correct! Sahi jawab." : `✗ Not quite. Sahi jawab hai ${q.a.split("").join(" and ")}.`}
            </p>
            <Why q={q} />
          </div>
        )}
      </article>

      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <button type="button" onClick={() => go(run.cur - 1)} disabled={run.cur === 0} className="rounded border border-rule py-2 disabled:opacity-40">
          ← Previous
        </button>
        <button
          type="button"
          onClick={() => {
            const flag = { ...run.flag };
            if (flag[n]) delete flag[n];
            else flag[n] = true;
            update({ ...run, flag });
          }}
          className={`rounded border py-2 ${run.flag[n] ? "border-warm text-warm" : "border-rule text-muted"}`}
        >
          {run.flag[n] ? "⚑ Flagged" : "⚑ Flag"}
        </button>
        <button
          type="button"
          onClick={() => (run.cur === total - 1 ? setAsk(true) : go(run.cur + 1))}
          className="rounded bg-accent py-2 font-medium text-paper"
        >
          {run.cur === total - 1 ? "Finish →" : "Next →"}
        </button>
      </div>

      <section className="mt-6 rounded border border-rule bg-surface p-5">
        <p className="eyebrow">Answer sheet</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5 sm:grid-cols-10">
          {run.order.map((m, i) => {
            const am = run.ans[m];
            const st = am ? (isRight(byN.get(m)!, am) ? "border-good/50 bg-good/10 text-good" : "border-flag/50 bg-flag/10 text-flag") : "border-rule";
            return (
              <button
                key={m}
                type="button"
                onClick={() => go(i)}
                aria-label={`Question ${i + 1}`}
                className={`mono relative rounded border py-1.5 text-xs ${st} ${i === run.cur ? "outline-2 outline-ink" : ""}`}
              >
                {i + 1}
                {run.flag[m] && <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-warm" />}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setAsk(true)} className="quiz-finish mt-4 w-full rounded border border-accent py-2 text-sm text-accent">
          Finish &amp; see my score
        </button>
      </section>

      {ask && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-ink/40 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="quiz-dlg" className="w-full max-w-sm rounded border border-rule bg-surface p-6">
            <h3 id="quiz-dlg" className="font-serif text-xl font-semibold">
              Finish the quiz?
            </h3>
            <p className="mt-2 text-sm text-muted">
              {total - answered ? `You still have ${total - answered} unanswered. They count as wrong.` : "All questions answered."}
            </p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={finish} className="quiz-yes rounded bg-accent px-4 py-2 text-sm font-medium text-paper">
                Finish
              </button>
              <button type="button" onClick={() => setAsk(false)} className="rounded border border-rule px-4 py-2 text-sm">
                Keep going
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
