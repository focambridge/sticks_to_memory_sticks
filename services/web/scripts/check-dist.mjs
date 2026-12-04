#!/usr/bin/env node
// Checks that dist/ is a self-contained static site that works from any folder or bucket:
// relative links only, every figure copied, no external URLs in the bundle.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const dist = join(root, "dist");
const problems = [];

const indexPath = join(dist, "index.html");
if (!existsSync(indexPath)) {
  console.error("dist/index.html is missing: run npm run build first.");
  process.exit(1);
}

// 1. Every src and href in index.html is relative (or an inline data: URI).
const html = readFileSync(indexPath, "utf8");
for (const match of html.matchAll(/\b(?:src|href)="([^"]*)"/g)) {
  const link = match[1];
  if (link.startsWith("data:")) continue;
  if (link.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(link)) {
    problems.push(`index.html links ${link}: links must be relative, e.g. ./assets/...`);
  }
}

// 2. Every figure in public/figures/ was copied to dist/figures/.
const expected = readdirSync(join(root, "public", "figures")).filter((f) => f.endsWith(".png"));
const copied = existsSync(join(dist, "figures")) ? readdirSync(join(dist, "figures")) : [];
const missing = expected.filter((f) => !copied.includes(f));
for (const f of missing) problems.push(`dist/figures/${f} is missing`);

// 3. No external URLs in the bundle, apart from XML namespaces and React's error-decoder links.
const allowed = [/^http:\/\/www\.w3\.org\//, /^https:\/\/reactjs\.org\/docs\/error-decoder/, /^https:\/\/react\.dev\/errors\//];
const assets = existsSync(join(dist, "assets")) ? readdirSync(join(dist, "assets")) : [];
for (const file of assets.filter((f) => /\.(js|css)$/.test(f))) {
  const text = readFileSync(join(dist, "assets", file), "utf8");
  for (const match of text.matchAll(/https?:\/\/[^\s"'`)<>\\]+/g)) {
    if (!allowed.some((re) => re.test(match[0]))) problems.push(`assets/${file} contains the URL ${match[0]}`);
  }
}

if (problems.length) {
  console.error(`dist/ is not portable (${problems.length} problem${problems.length === 1 ? "" : "s"}):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`dist/ is portable: relative links only, ${expected.length} figures, no external URLs.`);
