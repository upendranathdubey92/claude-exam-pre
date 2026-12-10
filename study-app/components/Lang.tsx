"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { DOMAIN_TR, LANGS, UI, pick, type Lang, type L } from "@/lib/i18n";
import type { Domain } from "@/lib/exam";

const KEY = "ccdvf-lang-v1";

// Module-level store: the choice is global to the page, so it does not need context.
let current: Lang | null = null;
const listeners = new Set<() => void>();

function valid(v: unknown): v is Lang {
  return v === "en" || v === "hi" || v === "hinglish";
}

function getSnapshot(): Lang {
  if (current) return current;
  try {
    const raw = localStorage.getItem(KEY);
    if (valid(raw)) current = raw;
  } catch {
    /* private window — English is a fine default */
  }
  return (current ??= "en");
}

function getServerSnapshot(): Lang {
  return "en";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useLang().lang;
  useEffect(() => {
    document.documentElement.dataset.lang = lang;
  }, [lang]);
  return <>{children}</>;
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLang = useCallback((l: Lang) => {
    current = l;
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
    listeners.forEach((fn) => fn());
  }, []);
  return { lang, setLang };
}

/** A UI string, looked up by its English text. Props stay serializable. */
export function Say({ k }: { k: string }) {
  const { lang } = useLang();
  return <>{pick(lang, k, UI[k])}</>;
}

export function LangSwitch() {
  const { lang, setLang } = useLang();
  const active = LANGS.find((l) => l.key === lang);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mono text-[11px] uppercase tracking-wider text-muted">
          <Say k="Reading language" />
        </span>
        <div className="flex gap-1">
          {LANGS.map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={() => setLang(l.key)}
              aria-pressed={lang === l.key}
              className={`mono border px-2 py-1 text-xs transition-colors ${
                lang === l.key
                  ? "border-modely text-modely"
                  : "border-rule text-muted hover:border-codey hover:text-ink"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      {active && <p className="text-[11px] text-muted">{active.hint}</p>}
    </div>
  );
}

function one(lang: Lang, en: string, t?: L) {
  return pick(lang, en, t);
}

/** Localized header text for a domain page. */
export function DomainIntro({ d }: { d: Domain }) {
  const { lang } = useLang();
  const tr = DOMAIN_TR[d.slug];
  return (
    <>
      <p className="max-w-[62ch] text-lg text-muted">{one(lang, d.oneLiner, tr?.oneLiner)}</p>
      <p className="max-w-[62ch] border-l-2 border-modely pl-4 text-sm text-muted">
        <span className="mono text-xs uppercase tracking-wider text-codey">
          <Say k="position" /> {d.startRank} <Say k="of 8" /> ·{" "}
        </span>
        {one(lang, d.startWhy, tr?.startWhy)}
      </p>
    </>
  );
}

const VERDICT: Record<string, string> = {
  false: "text-flag",
  true: "text-modely",
  careful: "text-codey",
};

/** The four learning sections, all localized. */
export function DomainLearning({ d }: { d: Domain }) {
  const { lang } = useLang();
  const tr = DOMAIN_TR[d.slug];

  return (
    <>
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="What you have to know cold" />
        </h2>
        <ul className="flex flex-col gap-3">
          {d.mustKnow.map((m, i) => (
            <li key={i} className="grid max-w-[72ch] grid-cols-[1.75rem_1fr] gap-3 text-[15px]">
              <span className="mono grid h-6 place-items-center border border-rule text-[11px] text-muted">
                {i + 1}
              </span>
              <span>{one(lang, m, tr?.mustKnow[i])}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="Traps" />
        </h2>
        <ul className="flex flex-col gap-4">
          {d.traps.map((t, i) => (
            <li key={t.claim} className="max-w-[70ch] border-l-2 border-flag pl-4">
              <p className="text-[15px]">
                &ldquo;{one(lang, t.claim, tr?.traps[i]?.claim)}&rdquo;{" "}
                <span className={`mono text-xs uppercase tracking-wider ${VERDICT[t.verdict]}`}>
                  {pick(lang, t.verdict, UI[t.verdict])}
                </span>
              </p>
              <p className="mt-1 text-sm text-muted">{one(lang, t.truth, tr?.traps[i]?.truth)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="Drill it" />
        </h2>
        <ul className="flex flex-col gap-3">
          {d.drills.map((q, i) => (
            <li key={q.q}>
              <details className="border border-rule bg-surface p-4 [&_summary]:cursor-pointer">
                <summary className="text-[15px] font-medium">{one(lang, q.q, tr?.drills[i]?.q)}</summary>
                <p className="mt-3 max-w-[66ch] text-sm text-modely">{one(lang, q.a, tr?.drills[i]?.a)}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          <Say k="Build it, don't just read it" />
        </h2>
        <ul className="flex max-w-[66ch] list-disc flex-col gap-2 pl-5 text-[15px]">
          {d.build.map((b, i) => (
            <li key={b}>{one(lang, b, tr?.build[i])}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
