# claude-exam-pre

Revision apps for the **Claude Certified Developer – Foundations (CCDV-F)** exam, written in simple
English with Hinglish alongside. Terms of art (API fields, product names, flags) stay in English.

| Folder | What it is | Port |
|---|---|---|
| `revision-app/` | The live app, built for **exam guide v1.1** (effective 7 December 2026): 8 domains, 24 subdomains, study plan, prep tracker, drills, traps, cheat sheet | 3100 |
| `study-app/` | The earlier app for exam guide v1.0, kept as an archive | 3000 |

Both are Next.js (App Router, TypeScript, Tailwind).

## Not in this repository

This repo holds the **code only**. These are kept local:

- `revision-app/lib/lessons/`: the 24 full lessons and their line-by-line Hinglish
- `study-app/lib/deep.ts`: the per-lesson deep notes

That content is condensed from a paid course, so it isn't published. Without it, the apps won't build.
To run them, add those files back, matching the types in `revision-app/lib/lessons/types.ts`
and `revision-app/lib/lessons/hi/types.ts`.

The study PDFs, notes and worklog are also kept local.

## Run

```bash
cd revision-app
npm ci
npx next build      # it stops once on a Next.js advisory notice; run it again
npx next start -p 3100
```

On Windows, `start.cmd` and `stop.cmd` do the same.

## Checks

From `revision-app/`:

- `node check_hi.mjs`: every English lesson line has its Hinglish line
- `node check_hi_summary.mjs`: the same check for the "Know this cold / Traps / Test yourself" blocks
- `npx tsc --noEmit`: type-check
