// Build step: refresh package facts (price, tests, parameters, home, fasting, prep) in data/health-packages.json from the
// app's catalogue so the pages Google sees carry the live numbers. Presentation fields are untouched.
//   - Writes only on Vercel (VERCEL=1) or with CATALOGUE_SYNC_WRITE=1; otherwise it just reports what would change.
//   - If the app is unreachable it warns and keeps the committed file (a deploy is never blocked by the app being down).
//   - If the app answers but a mapped package is missing, it FAILS the build loudly instead of dropping a card.
//   - SKIP_CATALOGUE_SYNC=1 skips it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fetchAppPackages, mergeFromApp } from "../lib/catalogMerge.mjs";

if (process.env.SKIP_CATALOGUE_SYNC === "1") { console.log("[catalogue-sync] skipped"); process.exit(0); }
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "health-packages.json");
const base = JSON.parse(fs.readFileSync(file, "utf8"));
const write = process.env.VERCEL === "1" || process.env.CATALOGUE_SYNC_WRITE === "1";

let apps;
try { apps = await fetchAppPackages({ cache: "no-store" }); }
catch (e) { console.warn(`[catalogue-sync] app unreachable (${e.message}); keeping the committed data`); process.exit(0); }

const { data, problems, notes } = mergeFromApp(base, apps);
for (const n of notes) console.log("[catalogue-sync] hold: " + n);
if (problems.length) { console.error("[catalogue-sync] FAILED:\n  " + problems.join("\n  ")); process.exit(1); }

const flat = (d) => new Map(d.packages.flatMap((g) => g.variants.map((v) => [v.name, v])));
const a = flat(base), b = flat(data);
let changes = 0;
for (const [name, nv] of b) {
  const ov = a.get(name) || a.get("Women's Comprehensive");
  const diffs = [];
  if (ov.price !== nv.price) diffs.push(`price ${ov.price} -> ${nv.price}`);
  if (ov.parameters !== nv.parameters) diffs.push(`parameters ${ov.parameters} -> ${nv.parameters}`);
  if (!!ov.home_collection !== !!nv.home_collection) diffs.push(`home ${ov.home_collection} -> ${nv.home_collection}`);
  if ([...(ov.tests || [])].map((t) => t.toLowerCase()).sort().join("|") !== [...(nv.tests || [])].map((t) => t.toLowerCase()).sort().join("|")) diffs.push("tests differ");
  if (diffs.length) { changes++; console.log(`[catalogue-sync] ${name}: ${diffs.join("; ")}`); }
}
console.log(`[catalogue-sync] ${data.packages.reduce((n, g) => n + g.variants.length, 0)} variants checked, ${changes} differ from the committed file`);
if (write) { fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n"); console.log("[catalogue-sync] wrote data/health-packages.json"); }
