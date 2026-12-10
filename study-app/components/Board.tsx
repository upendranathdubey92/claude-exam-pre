"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DOMAINS, ORDERS, order, type OrderKey, type Domain } from "@/lib/exam";

type Status = "todo" | "doing" | "done";
const NEXT: Record<Status, Status> = { todo: "doing", doing: "done", done: "todo" };
const LABEL: Record<Status, string> = { todo: "not started", doing: "in progress", done: "done" };
const KEY = "ccdvf-status-v1";

function statusClass(s: Status) {
  if (s === "done") return "border-modely text-modely";
  if (s === "doing") return "border-codey text-codey";
  return "border-rule text-muted";
}

export default function Board() {
  const [key, setKey] = useState<OrderKey>("start");
  const [status, setStatus] = useState<Record<string, Status>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setStatus(JSON.parse(raw));
    } catch {
      /* private window or blocked storage — the board still works */
    }
  }, []);

  function cycle(slug: string) {
    setStatus((prev) => {
      const next = { ...prev, [slug]: NEXT[prev[slug] ?? "todo"] };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const list = useMemo(() => order(key), [key]);
  const covered = DOMAINS.filter((d) => status[d.slug] === "done").reduce((a, d) => a + d.weight, 0);
  const hoursLeft = DOMAINS.filter((d) => status[d.slug] !== "done").reduce((a, d) => a + d.hours, 0);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="eyebrow">Order the work</div>
        <div className="flex flex-wrap gap-2">
          {ORDERS.map((o) => (
            <button
              key={o.key}
              onClick={() => setKey(o.key)}
              aria-pressed={key === o.key}
              className={`mono rounded-xs border px-3 py-1.5 text-xs transition-colors ${
                key === o.key ? "border-modely bg-modely/10 text-modely" : "border-rule text-muted hover:text-ink"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">{ORDERS.find((o) => o.key === key)!.hint}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-rule py-3 text-sm">
        <span>
          <b className="mono">{covered.toFixed(1)}%</b>{" "}
          <span className="text-muted">of the exam marked done</span>
        </span>
        <span>
          <b className="mono">{hoursLeft}h</b> <span className="text-muted">of study left at my estimates</span>
        </span>
        <span className="text-muted">Click a status chip to cycle it.</span>
      </div>

      <ol className="flex flex-col gap-3">
        {list.map((d, i) => (
          <Card key={d.slug} d={d} rank={i + 1} status={status[d.slug] ?? "todo"} onCycle={() => cycle(d.slug)} />
        ))}
      </ol>
    </section>
  );
}

function Card({
  d,
  rank,
  status,
  onCycle,
}: {
  d: Domain;
  rank: number;
  status: Status;
  onCycle: () => void;
}) {
  return (
    <li className="border border-rule bg-surface">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
        <div className="mono flex w-10 shrink-0 items-center justify-center self-stretch border border-rule text-sm text-muted sm:w-12">
          {rank}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <Link href={`/domains/${d.slug}`} className="font-serif text-lg font-semibold hover:text-modely">
              {d.name}
            </Link>
            <span className="mono text-xs text-muted">domain {d.num}</span>
          </div>
          <p className="max-w-[62ch] text-sm text-muted">{d.oneLiner}</p>
          <p className="max-w-[62ch] text-sm">
            <span className="mono text-xs uppercase tracking-wider text-codey">why here&nbsp;·&nbsp;</span>
            {d.startWhy}
          </p>
        </div>

        <div className="flex shrink-0 flex-row items-center gap-5 sm:flex-col sm:items-end sm:gap-2">
          <div className="text-right">
            <div className="mono text-xl tabular-nums">{d.weight}%</div>
            <div className="mono text-[11px] text-muted">
              ~{d.items} items · {d.hours}h
            </div>
            <div className="mono text-[11px] text-muted">{(d.weight / d.hours).toFixed(1)} marks/h</div>
          </div>
          <button
            onClick={onCycle}
            className={`mono rounded-xs border px-2.5 py-1 text-[11px] uppercase tracking-wider ${statusClass(status)}`}
          >
            {LABEL[status]}
          </button>
        </div>
      </div>

      <div className="h-1 w-full bg-raised">
        <div
          className={status === "done" ? "h-1 bg-modely" : "h-1 bg-rule"}
          style={{ width: `${(d.weight / 33.1) * 100}%` }}
        />
      </div>
    </li>
  );
}
