// Hinglish for one lesson, aligned index-by-index with the English in lib/lessons/dN.ts.
export type HiLesson = {
  objectives: string[];
  // sections[i][j] is the Hinglish for sections[i].points[j]
  sections: string[][];
  traps: { claim: string; truth: string }[];
  checks: { q: string; a: string }[];
};

export type HiMap = Record<string, HiLesson>;
