"use client";

import { useState, useSyncExternalStore } from "react";
import { DOMAINS, EXAM } from "@/lib/exam";
import { STEPS, type StepKey } from "@/lib/prep";

type State = Record<string, Partial<Record<StepKey, boolean>>>;

const KEY = "ccdvf11.prep.v1";
const listeners = new Set<() => void>();
let cache: State | null = null;

function read(): State {
  if (cache) return cache;
  let v: State = {};
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) v = JSON.parse(raw) as State;
  } catch {
    /* blocked storage or bad JSON — start empty */
  }
  cache = v;
  return v;
}

function write(next: State) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const EMPTY: State = {};

function usePrep() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

function toggle(id: string, step: StepKey) {
  const cur = read();
  const row = { ...(cur[id] ?? {}) };
  row[step] = !row[step];
  write({ ...cur, [id]: row });
}

function setRow(id: string, value: boolean) {
  const cur = read();
  const row: Partial<Record<StepKey, boolean>> = {};
  for (const s of STEPS) row[s.key] = value;
  write({ ...cur, [id]: row });
}

/** The prompt to paste into Claude Chat with the official guide attached. */
export function promptFor(domainName: string, num: number, id: string, title: string, weight: number) {
  return `I am preparing for the Claude Certified Developer - Foundations (${EXAM.code}) exam under exam guide ${EXAM.guide}. The official guide is attached.

Prepare study material for Domain ${num} - ${domainName}, subdomain ${id} ${title} (${weight}% of the exam).

Cover it in this order:
1. The important concepts, each named and defined plainly.
2. An explanation of each in simple English, with the reason it matters.
3. A worked example for each concept.
4. 10 scenario-based practice questions with the answers, and why each wrong option is wrong.

Keep every term of art in English. The exam is ${EXAM.items} scenario-based items in ${EXAM.minutes} minutes, so write for recognition under time pressure.`;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          /* clipboard blocked — fall back to a selectable prompt */
          window.prompt("Copy this prompt:", text);
        }
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
      className={`mono rounded border px-2 py-0.5 text-[10px] uppercase tracking-wider transition-colors ${
        done ? "border-good/50 text-good" : "border-rule text-muted hover:text-ink"
      }`}
    >
      {done ? "copied" : label}
    </button>
  );
}

export function PrepTracker() {
  const state = usePrep();

  const total = DOMAINS.flatMap((d) => d.subs).length * STEPS.length;
  let doneCount = 0;
  let weightDone = 0;
  for (const d of DOMAINS) {
    for (const s of d.subs) {
      const row = state[s.id] ?? {};
      const n = STEPS.filter((st) => row[st.key]).length;
      doneCount += n;
      if (n === STEPS.length) weightDone += s.weight;
    }
  }
  const pct = Math.round((doneCount / total) * 100);

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded border border-rule bg-surface px-4 py-3">
        <p className="mono text-sm">
          <span className={pct === 100 ? "text-good" : "text-accent"}>
            {doneCount} / {total}
          </span>{" "}
          <span className="text-muted">boxes ticked &middot; {pct}%</span>
        </p>
        <p className="mono text-sm text-muted">
          <span className="text-ink">{weightDone.toFixed(2)}%</span> of the paper fully prepared
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Clear every tick on this page? This cannot be undone.")) write({});
          }}
          className="mono ml-auto rounded border border-rule px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted hover:text-flag"
        >
          reset
        </button>
      </div>

      {DOMAINS.map((d) => {
        const subsDone = d.subs.filter(
          (s) => STEPS.every((st) => (state[s.id] ?? {})[st.key]),
        ).length;
        return (
          <section key={d.slug} className="mt-10">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-2">
              <h2 className="font-serif text-xl font-semibold">
                {d.num}. {d.name}
              </h2>
              <span className="mono text-xs text-muted">
                {d.weight}% &middot; {subsDone}/{d.subs.length} subdomains done
              </span>
              {d.weak && (
                <span className="mono rounded border border-flag/50 px-1.5 py-0.5 text-[10px] tracking-wider text-flag">
                  YOUR WEAK SPOT
                </span>
              )}
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-[14px]">
                <thead>
                  <tr>
                    <th className="eyebrow border-b border-rule px-2 py-1.5 text-left">Subdomain</th>
                    {STEPS.map((st) => (
                      <th
                        key={st.key}
                        title={st.hint}
                        className="eyebrow border-b border-rule px-2 py-1.5 text-center"
                      >
                        {st.label}
                      </th>
                    ))}
                    <th className="eyebrow border-b border-rule px-2 py-1.5 text-right">Prompt</th>
                  </tr>
                </thead>
                <tbody>
                  {d.subs.map((s) => {
                    const row = state[s.id] ?? {};
                    const all = STEPS.every((st) => row[st.key]);
                    return (
                      <tr key={s.id} className="border-b border-rule last:border-0">
                        <td className="px-2 py-2 align-middle">
                          <button
                            type="button"
                            onClick={() => setRow(s.id, !all)}
                            title={all ? "Clear this row" : "Tick the whole row"}
                            className="text-left hover:text-accent"
                          >
                            <span className="mono text-xs text-muted">{s.id}</span> {s.title}
                          </button>
                          <span className="mono ml-2 text-[10px] text-muted">{s.weight}%</span>
                        </td>
                        {STEPS.map((st) => {
                          const on = !!row[st.key];
                          return (
                            <td key={st.key} className="px-2 py-2 text-center align-middle">
                              <button
                                type="button"
                                aria-pressed={on}
                                aria-label={`${s.id} ${st.label}`}
                                onClick={() => toggle(s.id, st.key)}
                                className={`inline-flex h-5 w-5 items-center justify-center rounded border text-[11px] transition-colors ${
                                  on
                                    ? "border-good/60 bg-good/10 text-good"
                                    : "border-rule text-transparent hover:border-accent"
                                }`}
                              >
                                &#10003;
                              </button>
                            </td>
                          );
                        })}
                        <td className="px-2 py-2 text-right align-middle">
                          <CopyButton
                            label="copy"
                            text={promptFor(d.name, d.num, s.id, s.title, s.weight)}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </>
  );
}
