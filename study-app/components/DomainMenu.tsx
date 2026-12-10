"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Say } from "@/components/Lang";

export type MenuItem = {
  slug: string;
  num: number;
  name: string;
  weight: number;
  items: number;
  hasNotes: boolean;
  lessons?: string;
};

export default function DomainMenu({ items }: { items: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 transition-colors ${open ? "text-ink" : "text-muted hover:text-ink"}`}
      >
        <Say k="Domains" />
        <span aria-hidden className="mono text-[10px]">
          {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[340px] border border-rule bg-surface shadow-lg">
          <Link
            href="/"
            className="flex items-baseline justify-between gap-3 border-b border-rule px-4 py-3 hover:bg-raised"
          >
            <span className="text-[14px] font-medium">All eight, weighted and ordered</span>
            <span className="mono text-[10px] text-muted">board</span>
          </Link>

          <ul className="max-h-[70vh] overflow-y-auto">
            {items.map((d) => (
              <li key={d.slug} className="border-b border-rule last:border-b-0">
                <div className="flex items-stretch">
                  <Link
                    href={`/domains/${d.slug}`}
                    className="flex min-w-0 flex-1 flex-col gap-[2px] px-4 py-3 hover:bg-raised"
                  >
                    <span className="flex items-baseline gap-2">
                      <span className="mono text-[10px] uppercase tracking-wider text-muted">
                        D{d.num}
                      </span>
                      <span className="mono text-[10px] tabular-nums text-modely">{d.weight}%</span>
                      <span className="mono text-[10px] text-muted">~{d.items}q</span>
                    </span>
                    <span className="truncate text-[14px]">{d.name}</span>
                  </Link>
                  {d.hasNotes && (
                    <Link
                      href={`/deep/${d.slug}`}
                      title={`Full notes — lessons ${d.lessons}`}
                      className="mono flex shrink-0 items-center border-l border-rule px-3 text-[10px] uppercase tracking-wider text-muted hover:bg-raised hover:text-modely"
                    >
                      notes →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/deep"
            className="flex items-baseline justify-between gap-3 border-t border-rule px-4 py-3 hover:bg-raised"
          >
            <span className="text-[14px] font-medium">Full notes index</span>
            <span className="mono text-[10px] text-muted">100% covered</span>
          </Link>
        </div>
      )}
    </div>
  );
}
