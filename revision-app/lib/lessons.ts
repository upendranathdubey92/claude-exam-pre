import type { Lesson, LessonMap } from "./lessons/types";
import { D1 } from "./lessons/d1";
import { D2 } from "./lessons/d2";
import { D3 } from "./lessons/d3";
import { D4 } from "./lessons/d4";
import { D5 } from "./lessons/d5";
import { D6 } from "./lessons/d6";
import { D7 } from "./lessons/d7";
import { D8 } from "./lessons/d8";

import type { HiLesson, HiMap } from "./lessons/hi/types";
import { HI_D1 } from "./lessons/hi/d1";
import { HI_D2 } from "./lessons/hi/d2";
import { HI_D3 } from "./lessons/hi/d3";
import { HI_D4 } from "./lessons/hi/d4";
import { HI_D5 } from "./lessons/hi/d5";
import { HI_D6 } from "./lessons/hi/d6";
import { HI_D7 } from "./lessons/hi/d7";
import { HI_D8 } from "./lessons/hi/d8";
import type { HiSummary } from "./lessons/hi/summary-types";
import { HI_SUMMARY } from "./lessons/hi/summary";

export type { Lesson, LessonSection, LessonCheck } from "./lessons/types";
export type { HiLesson } from "./lessons/hi/types";

const HI: HiMap = { ...HI_D1, ...HI_D2, ...HI_D3, ...HI_D4, ...HI_D5, ...HI_D6, ...HI_D7, ...HI_D8 };

// Point-by-point Hinglish for a lesson, aligned with its English.
export function hiFor(id: string): HiLesson | undefined {
  return HI[id];
}

// Hinglish for a subdomain's "Know this cold / Traps / Test yourself" block in lib/exam.ts.
export function hiSummaryFor(id: string): HiSummary | undefined {
  return HI_SUMMARY[id];
}

/**
 * Full lesson content for all 24 subdomains, condensed from the CertSafari v1.1 course
 * (every lesson page fetched on 9 December 2026) and rewritten in our own words.
 */
export const LESSONS: LessonMap = { ...D1, ...D2, ...D3, ...D4, ...D5, ...D6, ...D7, ...D8 };

export function lessonFor(id: string): Lesson | undefined {
  return LESSONS[id];
}

/** Totals, used on the home page so the counts can never drift from the data. */
export const LESSON_STATS = (() => {
  const ids = Object.keys(LESSONS);
  let sections = 0;
  let points = 0;
  let traps = 0;
  let checks = 0;
  for (const id of ids) {
    const l = LESSONS[id];
    sections += l.sections.length;
    for (const s of l.sections) points += s.points.length + (s.table ? s.table.rows.length : 0);
    traps += l.traps.length;
    checks += l.checks.length;
  }
  return { lessons: ids.length, sections, points, traps, checks };
})();
