import data from "./quiz-data.json";
import data35 from "./quiz35-data.json";

export type QuizQ = {
  n: number;
  id: string;
  d: string;
  m: boolean;
  a: string;
  en: { q: string; o: Record<string, string>; x: string };
  hi?: { q: string; x: string };
};

// Matthew Purcell community set, CC BY-NC 4.0; credited on the page.
export const QUIZ = data as QuizQ[];
// From RahulT's CCDF quiz study guide; English parsed from it, Hinglish added.
export const QUIZ35 = data35 as QuizQ[];
export const PASS = 0.72;
