import data from "./lessons/quiz.json";

export type QuizQ = {
  n: number;
  id: string;
  d: string;
  m: boolean;
  a: string;
  en: { q: string; o: Record<string, string>; x: string };
  hi: { q: string; x: string };
};

// Kept local only (gitignored); the public build gets an empty list from stub-lessons.mjs.
export const QUIZ = data as QuizQ[];
export const PASS = 0.72;
