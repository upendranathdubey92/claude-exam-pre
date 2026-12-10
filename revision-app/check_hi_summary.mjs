// Checks lib/lessons/hi/summary.ts lines up with know/traps/drills in lib/exam.ts.
import { createJiti } from "jiti";
const jiti = createJiti(import.meta.url, { alias: { "@": process.cwd() } });
const { DOMAINS } = await jiti.import(process.cwd() + "/lib/exam.ts");
const { HI_SUMMARY } = await jiti.import(process.cwd() + "/lib/lessons/hi/summary.ts");
let bad = 0, total = 0;
const err = (m) => { console.log(m); bad++; };
for (const D of DOMAINS) for (const s of D.subs) {
  const h = HI_SUMMARY[s.id];
  if (!h) { err(`${s.id}: missing`); continue; }
  for (const k of ["know", "traps", "drills"]) if (s[k].length !== h[k]?.length) err(`${s.id}: ${k} en=${s[k].length} hi=${h[k]?.length}`);
  const all = [...h.know, ...h.traps.flatMap(t => [t.claim, t.truth]), ...h.drills.flatMap(d => [d.q, d.a])];
  all.forEach((x, i) => (typeof x !== "string" || x.trim().length < 3) && err(`${s.id}: empty #${i}`));
  total += all.length;
}
console.log(bad ? `FAIL: ${bad} problem(s)` : `OK: ${total} Hinglish strings, all aligned`);
process.exit(bad ? 1 : 0);
