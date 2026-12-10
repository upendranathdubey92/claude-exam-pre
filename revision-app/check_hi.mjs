// Usage: node check_hi.mjs [1..8]  — checks Hinglish files line up with the English lessons.
import { createJiti } from "jiti";
import fs from "fs";
const jiti = createJiti(import.meta.url, { alias: { "@": process.cwd() } });
const only = process.argv[2];
let bad = 0, total = 0;
for (let d = 1; d <= 8; d++) {
  if (only && String(d) !== only) continue;
  const en = (await jiti.import(process.cwd() + `/lib/lessons/d${d}.ts`))[`D${d}`];
  const f = process.cwd() + `/lib/lessons/hi/d${d}.ts`;
  if (!fs.existsSync(f)) { console.log(`D${d}: MISSING hi/d${d}.ts`); bad++; continue; }
  const hi = (await jiti.import(f))[`HI_D${d}`];
  const err = (m) => { console.log(`D${d} ${m}`); bad++; };
  for (const id of Object.keys(en)) {
    const e = en[id], h = hi?.[id];
    if (!h) { err(`${id}: no Hinglish lesson`); continue; }
    const eq = (a, b, what) => a !== b && err(`${id}: ${what} en=${a} hi=${b}`);
    eq(e.objectives.length, h.objectives.length, "objectives");
    eq(e.sections.length, h.sections.length, "sections");
    e.sections.forEach((s, i) => eq(s.points.length, h.sections[i]?.length, `section ${i + 1} points`));
    eq(e.traps.length, h.traps.length, "traps");
    eq(e.checks.length, h.checks.length, "checks");
    const all = [...h.objectives, ...h.sections.flat(), ...h.traps.flatMap(t => [t.claim, t.truth]), ...h.checks.flatMap(c => [c.q, c.a])];
    all.forEach((s, k) => (typeof s !== "string" || s.trim().length < 3) && err(`${id}: empty string #${k}`));
    total += all.length;
  }
  for (const id of Object.keys(hi || {})) if (!en[id]) err(`${id}: extra lesson not in English`);
}
console.log(bad ? `FAIL: ${bad} problem(s)` : `OK: ${total} Hinglish strings, all aligned`);
process.exit(bad ? 1 : 0);
