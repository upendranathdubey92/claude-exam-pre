// Copies out/**/__next.<a>/<b>/__PAGE__.txt to __next.<a>.<b>.__PAGE__.txt, the flat name the client prefetches on a static host.
import fs from "node:fs";
import path from "node:path";
const out = path.join(import.meta.dirname, "..", "out");
let made = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && e.name.startsWith("__next.")) {
      for (const f of fs.readdirSync(p, { recursive: true, withFileTypes: true })) {
        if (!f.isFile()) continue;
        const abs = path.join(f.parentPath ?? f.path, f.name);
        const flat = [e.name, ...path.relative(p, abs).split(path.sep)].join(".");
        const dst = path.join(dir, flat);
        if (!fs.existsSync(dst)) { fs.copyFileSync(abs, dst); made++; }
      }
    } else if (e.isDirectory() && e.name !== "_next") walk(p);
  }
};
walk(out);
console.log(`flatten-segments: wrote ${made} flat prefetch file(s)`);
