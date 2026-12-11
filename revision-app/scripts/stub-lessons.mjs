// Writes empty lesson files where the real (local-only) ones are missing, so a public build works without them.
import fs from "node:fs";
import path from "node:path";
const dir = path.join(import.meta.dirname, "..", "lib", "lessons");
const files = [];
for (let d = 1; d <= 8; d++) {
  files.push([`d${d}.ts`, `import type { LessonMap } from "./types";\nexport const D${d}: LessonMap = {};\n`]);
  files.push([`hi/d${d}.ts`, `import type { HiMap } from "./types";\nexport const HI_D${d}: HiMap = {};\n`]);
}
files.push(["hi/summary.ts", `import type { HiSummaryMap } from "./summary-types";\nexport const HI_SUMMARY: HiSummaryMap = {};\n`]);
files.push(["quiz.json", "[]\n"]);
let made = 0;
for (const [rel, body] of files) {
  const f = path.join(dir, rel);
  if (fs.existsSync(f)) continue;
  fs.writeFileSync(f, body);
  made++;
}
console.log(`stub-lessons: wrote ${made} placeholder file(s), kept ${files.length - made} real one(s)`);
