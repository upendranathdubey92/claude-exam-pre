/**
 * The four things the preparation tip says to cover for every subdomain.
 *
 * This lives in lib/, not in the client component, because the server page renders it too —
 * a value exported from a "use client" module reaches a server component as a client
 * reference, not as the array itself.
 */
export const STEPS = [
  { key: "concepts", label: "Concepts", hint: "The important concepts, named and defined" },
  { key: "explained", label: "Explained", hint: "Each one explained in plain language" },
  { key: "examples", label: "Examples", hint: "A worked example for each" },
  { key: "questions", label: "Practice Qs", hint: "Practice questions, attempted and marked" },
] as const;

export type StepKey = (typeof STEPS)[number]["key"];
