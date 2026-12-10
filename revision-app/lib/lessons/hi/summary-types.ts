// Hinglish for the "Know this cold / Traps / Test yourself" block of each subdomain in lib/exam.ts.
export type HiSummary = {
  know: string[];
  traps: { claim: string; truth: string }[];
  drills: { q: string; a: string }[];
};

export type HiSummaryMap = Record<string, HiSummary>;
