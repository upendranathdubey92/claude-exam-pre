"use client";

import { useState, useSyncExternalStore } from "react";
import type { Drill, Trap, Verdict } from "@/lib/exam";
import { Pair } from "./Hing";

/** Click to reveal. Used for every drill answer so the page works as self-testing. */
export function Reveal({ q, a, hiQ, hiA }: Drill & { hiQ?: string; hiA?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-rule py-3 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 text-left"
      >
        <span className="mono mt-0.5 shrink-0 text-xs text-accent">{open ? "−" : "+"}</span>
        <span className="font-medium">
          {q}
          {hiQ && <span className="hing reveal-hiq mt-1 block text-[15px] font-normal text-muted">{hiQ}</span>}
        </span>
      </button>
      {open && (
        <div className={`mt-2 pl-6 text-[15px] text-muted ${hiA ? "grid gap-x-7 gap-y-2 md:grid-cols-2" : ""}`}>
          <p className="reveal-en">{a}</p>
          {hiA && <p className="hing reveal-hi border-l-2 border-warm/40 pl-3.5">{hiA}</p>}
        </div>
      )}
    </div>
  );
}

const VERDICT: Record<Verdict, { label: string; cls: string }> = {
  false: { label: "FALSE", cls: "text-flag border-flag/40" },
  true: { label: "TRUE", cls: "text-good border-good/40" },
  careful: { label: "CAREFUL", cls: "text-warm border-warm/40" },
};

export function TrapCard({
  claim,
  verdict,
  truth,
  hiClaim,
  hiTruth,
}: Trap & { hiClaim?: string; hiTruth?: string }) {
  const v = VERDICT[verdict];
  return (
    <div className="rounded border border-rule bg-surface p-4">
      <Pair hi={hiClaim} className="text-[15px] italic text-muted">
        &ldquo;{claim}&rdquo;
      </Pair>
      <Pair hi={hiTruth} className="mt-2">
        <span className="flex items-start gap-2">
          <span className={`mono shrink-0 rounded border px-1.5 py-0.5 text-[10px] ${v.cls}`}>{v.label}</span>
          <span className="text-[15px]">{truth}</span>
        </span>
      </Pair>
    </div>
  );
}

/** Per-domain status, kept in localStorage.
 *  One shared store, so the header bar and the cards on the page can never disagree. */
export type Status = "todo" | "doing" | "done";
const NEXT: Record<Status, Status> = { todo: "doing", doing: "done", done: "todo" };
const LABEL: Record<Status, string> = { todo: "not started", doing: "in progress", done: "done" };
const CLS: Record<Status, string> = {
  todo: "border-rule text-muted",
  doing: "border-warm/50 text-warm",
  done: "border-good/50 text-good",
};
const DOT: Record<Status, string> = { todo: "bg-rule", doing: "bg-warm", done: "bg-good" };

const PREFIX = "ccdvf11.status.";
const keyFor = (slug: string) => PREFIX + slug;
const listeners = new Set<() => void>();
const cache = new Map<string, Status>();

function read(slug: string): Status {
  const hit = cache.get(slug);
  if (hit) return hit;
  let v: Status = "todo";
  try {
    const raw = localStorage.getItem(keyFor(slug));
    if (raw === "todo" || raw === "doing" || raw === "done") v = raw;
  } catch {
    /* ignore */
  }
  cache.set(slug, v);
  return v;
}

function write(slug: string, v: Status) {
  cache.set(slug, v);
  try {
    localStorage.setItem(keyFor(slug), v);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

/** Also listens for another tab changing the same keys. */
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key.startsWith(PREFIX)) {
      cache.clear();
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStatus(slug: string): [Status, () => void] {
  const s = useSyncExternalStore(
    subscribe,
    () => read(slug),
    () => "todo" as Status,
  );
  return [s, () => write(slug, NEXT[read(slug)])];
}

/** Every status in one comma-joined string, so the snapshot stays a stable primitive. */
export function useStatuses(slugs: string[]): Status[] {
  const joined = useSyncExternalStore(
    subscribe,
    () => slugs.map(read).join(","),
    () => slugs.map(() => "todo").join(","),
  );
  return joined.split(",") as Status[];
}

const stop = (e: React.MouseEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

export function StatusChip({ slug }: { slug: string }) {
  const [s, cycle] = useStatus(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        stop(e);
        cycle();
      }}
      title="Click to change: not started → in progress → done"
      className={`mono rounded border px-2 py-0.5 text-[10px] uppercase tracking-wider ${CLS[s]}`}
    >
      {LABEL[s]}
    </button>
  );
}

/** The same control, shrunk to a dot, for the header bar. */
export function StatusDot({ slug }: { slug: string }) {
  const [s, cycle] = useStatus(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        stop(e);
        cycle();
      }}
      aria-label={`Status: ${LABEL[s]}. Click to change.`}
      title={`${LABEL[s]} — click to change`}
      className={`h-2 w-2 shrink-0 rounded-full ring-1 ring-rule ${DOT[s]}`}
    />
  );
}

export function Tag({ kind }: { kind: "new" | "weak" | "deeper" }) {
  const map = {
    new: { t: "NEW IN 1.1", c: "border-accent/50 text-accent" },
    weak: { t: "YOUR WEAK SPOT", c: "border-flag/50 text-flag" },
    deeper: { t: "DEEPER THAN 1.0", c: "border-warm/50 text-warm" },
  }[kind];
  return (
    <span className={`mono rounded border px-1.5 py-0.5 text-[10px] tracking-wider ${map.c}`}>{map.t}</span>
  );
}
