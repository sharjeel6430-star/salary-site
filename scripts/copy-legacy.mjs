// v28: copy the pages restored from the v26.6 build (legacy/v26-6/) into out/ after `next build`.
// Never overwrites a file this build produced, so rebuilt pages always win. See lib/legacy.ts.
import { cpSync, existsSync, readdirSync, statSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";

const src = "legacy/v26-6";
const dest = "out";
let copied = 0, kept = 0;
function walk(rel) {
  for (const name of readdirSync(join(src, rel))) {
    const r = join(rel, name);
    if (statSync(join(src, r)).isDirectory()) { walk(r); continue; }
    const to = join(dest, r);
    if (existsSync(to)) { kept++; continue; }
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(join(src, r), to);
    copied++;
  }
}
if (!existsSync(src)) { console.log("legacy: nothing to copy"); process.exit(0); }
walk("");
console.log(`legacy: ${copied} files copied from ${src}, ${kept} already built (kept the new build's copy)`);
