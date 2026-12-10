# CCDV-F Prep

A study app for the **Claude Certified Developer – Foundations** exam. All eight blueprint domains,
each one diagrammed, weighted, and sortable four ways.

```bash
npm install
npm run dev     # http://localhost:3000
# or on Windows: double-click start.cmd / stop.cmd (dev server on :3000, opens the browser)
npm run build && npx next start -p 3000
```

## What's in it

| Route | What it does |
|---|---|
| `/` | Exam facts, the weight chart, and the board: four orderings plus per-domain status saved in `localStorage` |
| `/domains/[slug]` | One page per domain — skills with their individual weights, a diagram of the mechanism, what to know cold, traps, drills, and what to build |
| `/plan` | The seven-day plan, weighted by the blueprint, plus exam-day logistics |
| `/traps` | Every trap and drill from all eight domains on one page, for the morning of |

## The four orderings

| Key | Order | Use it when |
|---|---|---|
| `start` | Teaching order | Default. Foundations before the things built on them. |
| `high` | Weight, high → low | You have limited time and want the most marks first. |
| `low` | Weight, low → high | You want the small domains cleared for momentum. |
| `roi` | Weight ÷ estimated hours | Cheapest marks per hour of study. |

Defined in `lib/exam.ts` (`startRank`, `weight`, `hours`) and applied by `order()`.

## Content and sources

`lib/exam.ts` is the single source of truth — domains, weights, skills, must-knows, traps, drills and
the day plan. Everything in it traces to the **Claude Certified Developer – Foundations Exam Guide
v1.0 (effective July 2026)**: 53 items, 120 minutes, scaled cut score 720 of 1,000, $125, 12-month
validity, Pearson VUE. Domain weights are the published blueprint weights; item counts are those
weights applied to 53 and are approximate.

Editing content means editing that one file — pages and diagrams read from it.

## Diagrams

`components/Diagrams.tsx` — hand-authored inline SVG, no charting library. Two colours carry meaning
throughout:

- **orange (`--code`)** — control your code owns
- **teal (`--model`)** — control the model owns

`DomainDiagrams` dispatches on slug; add a case there when you add a domain.

## Theming

CSS variables in `app/globals.css`, exposed to Tailwind through `@theme inline`. Light and dark are
both defined, for `prefers-color-scheme` and for an explicit `data-theme` attribute. No `dark:`
variants anywhere — utilities resolve through the variables.

## Notes

- `cacheComponents` is deliberately off in `next.config.ts`: the site is fully static, and that flag
  forbids `dynamicParams`, which is what makes an unknown `/domains/<slug>` return a real 404.
- Status tracking is per-browser `localStorage`. Reads and writes are wrapped in `try/catch`, so a
  private window or blocked site data degrades to "nothing saved" rather than a blank page.

## Verified

- `npm run build` clean; 14 pages prerendered.
- Production server: all 11 routes 200, `/domains/<unknown>` 404, 30 content assertions pass.
- Dev server, headed Chromium: 15 interaction checks pass (all four orderings lead with the right
  domain, status cycles and survives a reload, drills expand, five pattern diagrams render, no
  horizontal scroll at 390px). Screenshots and trace in
  `~/.claude/playwright-runs/20261028-1601-ccdvf-prep/`.
