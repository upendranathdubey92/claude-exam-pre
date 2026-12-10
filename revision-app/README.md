# CCDV-F Revision — exam guide v1.1

Revision app for the **Claude Certified Developer – Foundations** exam under **guide v1.1**, which takes
effect on 7 December 2026. Built for an exam date of **Friday 11 December 2026**.

This is a separate app from `../study-app`, which is built on guide **v1.0** (53 items, old weights).
Nothing here overwrites that. Use this one.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npx next start -p 3100
# or on Windows: start.cmd / stop.cmd  (production server on :3100, opens the browser)
```

`npx next build` currently stops once on a Next.js security-advisory notice and asks you to retry.
Running it a second time completes the build. `start.ps1` handles that retry for you.

## Routes

| Route | What it is |
|---|---|
| `/` | Exam facts for v1.1, the days-left countdown, the weight chart, and all eight domains with per-domain status saved in `localStorage` |
| `/whats-new` | v1.0 → v1.1 only: the weight table side by side, format changes, what is brand new, what was deleted, what got deeper, what still transfers |
| `/d/[slug]` | One page per domain — every subdomain with a plain-English explanation, a Hinglish line, "know this cold" points, traps, and click-to-reveal drills |
| `/plan` | Seven days, Fri 4 Dec → Thu 10 Dec, ordered by what you do not know rather than by domain number |
| `/drill` | All 77 drills, shuffled, filterable by domain or by "weak: D1 + D2", with reveal and scoring |
| `/traps` | All 65 traps on one page, grouped by domain — the day-before read |
| `/cheat` | Ten groups of directly-asked facts on a single page — the final read |

## Content

`lib/exam.ts` is the single source of truth: 8 domains, 24 subdomains, 255 must-know points, 65 traps,
77 drills. `lib/plan.ts` holds the 7-day plan, the v1.0→v1.1 change list and the cheat sheet.
Editing content means editing those two files — every page reads from them.

Weights come from the published v1.1 blueprint. Per-domain item counts are those weights applied to the
60 scored items and are approximate.

### How it is tuned to this candidate

- **Domains 1 and 2 carry a "YOUR WEAK SPOT" tag** and get days 2 and 3 of the plan — together they are
  37% of the paper.
- **The three subdomains with zero v1.0 coverage** (4.1 Evaluation Design, 3.2 Claude Code Customization
  and Extension, 6.4 Grounding and Source Citation) are day 1, tagged `NEW IN 1.1`.
- Subdomains that existed in v1.0 but got materially deeper are tagged `DEEPER THAN 1.0`.

## Language

Every explanation is short-sentence English with a Hinglish line underneath. Terms of art stay in English
in both — `stop_reason`, `PreToolUse`, `cache_read_input_tokens`, Opus/Sonnet/Haiku, HTTP codes — because
the exam is in English and translating them costs recognition speed. The Hinglish lines toggle off from
the header; the choice is saved in `localStorage`.

## Notes

- `cacheComponents` is deliberately off in `next.config.ts`: the site is fully static, and that flag
  forbids `dynamicParams`, which is what makes an unknown `/d/<slug>` a real 404.
- All `localStorage` reads and writes are wrapped in `try/catch`, so a private window or blocked site
  data degrades to "nothing saved" rather than a blank page.
- Port 3100, so it can run alongside `study-app` on 3000.

## Verified

- `npm run build` clean, TypeScript passes, 16 pages prerendered.
- Production server on :3100 — all 14 routes 200, `/d/<unknown>` 404, 25 content assertions pass.
- Headed Chromium (`headless: false`, `slowMo: 800`), **two consecutive runs, 19/19 checks each**:
  countdown computes client-side, status chip cycles and survives a reload, Hinglish toggle hides and
  restores all HI lines, the v1.0→v1.1 weight row reads 33% → 20% (−13), drills expand, the drill runner
  filters to D1+D2 and scores, 65 trap badges render, the cheat sheet renders 10 groups, unknown slug is
  a real 404, no horizontal scroll at 390px, and no console errors or unexpected 4xx.
  Screenshots and `trace.zip` in `~/.claude/playwright-runs/20261204-1150-ccdvf-v11-run1/` and `-run2/`.
- **Not tested:** nothing is checked against the live CertSafari question bank, and no accessibility audit
  beyond focus-visible styling and keyboard-reachable buttons was run.
