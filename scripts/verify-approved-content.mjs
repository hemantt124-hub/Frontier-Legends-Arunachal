// Checks that every string in src/content/approved.ts appears verbatim in the brief.
// Usage: npm run verify:content
import { readFileSync } from "node:fs";

const brief = readFileSync(new URL("../docs/PROJECT_BRIEF.md", import.meta.url), "utf8");
const src = readFileSync(new URL("../src/content/approved.ts", import.meta.url), "utf8");

// Code-only values (slugs, hrefs, anchors) are not approved copy.
const skip = /^(\/|#|[a-z0-9-]+$)/;
const strings = [...src.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).filter((s) => !skip.test(s));

let failed = 0;
for (const s of strings) {
  if (!brief.includes(s)) {
    console.error(`NOT IN BRIEF: ${s}`);
    failed++;
  }
}
console.log(`${strings.length - failed}/${strings.length} approved strings match the brief exactly.`);
process.exit(failed ? 1 : 0);
