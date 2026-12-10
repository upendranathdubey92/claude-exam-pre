/**
 * Full lesson content, one entry per subdomain, condensed from the CertSafari v1.1
 * course (fetched 9 December 2026) and written in our own words.
 *
 * English is the primary text. `hi` carries the Hinglish line for that section and is
 * shown only when the reader turns Hinglish on in the header.
 */

export type LessonSection = {
  /** Section heading, in plain English. */
  h: string;
  /** The substantive points. Keep every exact flag, number and error code. */
  points: string[];
  /** One Hinglish line summarising the section. */
  hi?: string;
  /** An optional small table: header row first, then body rows. */
  table?: { head: string[]; rows: string[][] };
};

export type LessonCheck = { q: string; a: string };

export type Lesson = {
  /** "You will be able to..." from the course. */
  objectives: string[];
  /** The one-line idea the whole lesson hangs on. */
  idea: string;
  hiIdea: string;
  sections: LessonSection[];
  /** The lesson's own "exam traps / common mistakes". */
  traps: { claim: string; truth: string }[];
  /** Checkpoint questions with the correct answer. */
  checks: LessonCheck[];
};

export type LessonMap = Record<string, Lesson>;
