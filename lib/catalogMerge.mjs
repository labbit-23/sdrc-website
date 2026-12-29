// One source of truth for package FACTS = the app's public catalogue (Hub catalogue, served by app.sdrc.in).
// The website keeps only presentation data (images, order, most-booked, wording, highlights, icons) in
// data/health-packages.json and joins to the app by package `code` through data/packageCodes.json.
// Used by scripts/sync-from-app.mjs (build time) and app/api/health-packages (request time).
import codeMap from "../data/packageCodes.json" with { type: "json" };

export const APP_BASE = (process.env.APP_CATALOG_BASE_URL || "https://app.sdrc.in").replace(/\/$/, "");

export async function fetchAppPackages(fetchOptions = {}) {
  const codes = Array.from(new Set(Object.values(codeMap.codes)));
  const found = [];
  for (let i = 0; i < codes.length; i += 25) {
    const chunk = codes.slice(i, i + 25);
    const res = await fetch(`${APP_BASE}/api/app/catalog/public/prices?p=${chunk.join(",")}`, {
      signal: AbortSignal.timeout(8000),
      ...fetchOptions,
    });
    if (!res.ok) throw new Error(`catalogue ${res.status}`);
    const data = await res.json();
    if (!data || !Array.isArray(data.packages)) throw new Error("catalogue: unexpected shape");
    found.push(...data.packages);
  }
  return found;
}

const lc = (s) => String(s || "").toLowerCase();

// Returns { data, problems }. `problems` lists mapped codes the app did not return (the variant keeps its committed values).
export function mergeFromApp(base, appPackages) {
  const byCode = new Map(appPackages.map((p) => [p.code, p]));
  const problems = [];
  const notes = [];
  const data = JSON.parse(JSON.stringify(base));
  for (const group of data.packages) {
    const next = [];
    for (const v of group.variants) {
      const names = codeMap.splitFrom[v.name] || [v.name];
      for (const name of names) {
        const variant = { ...v, name };
        // A split variant is two products now: the badge belongs to neither until Pavan says which.
        if (names.length > 1) delete variant.is_most_booked;
        const ap = byCode.get(codeMap.codes[name]);
        if (!ap) {
          problems.push(`${name}: code ${codeMap.codes[name] || "(unmapped)"} not returned by the app`);
          next.push(variant);
          continue;
        }
        variant.price = Math.round(Number(ap.price));
        if (ap.parameters != null) variant.parameters = ap.parameters;
        if (Array.isArray(ap.tests) && ap.tests.length) variant.tests = ap.tests;
        variant.home_collection = !!ap.home;
        if (ap.fasting != null) variant.fasting = ap.fasting;
        if (Array.isArray(ap.prep)) variant.prep = ap.prep;
        if (Array.isArray(ap.systems)) variant.systems = ap.systems;
        if (Array.isArray(ap.setTimes)) variant.setTimes = ap.setTimes;
        const hold = codeMap.holdSiteValues?.[name];
        if (hold) {
          for (const [k, h] of Object.entries(hold)) {
            if (k === "_note") continue;
            if (JSON.stringify(variant[k]) === JSON.stringify(h.whileAppSays)) {
              notes.push(`${name}: keeping the site's "${k}" while the Hub still says the older value`);
              variant[k] = h.keep;
            } else {
              notes.push(`${name}: the Hub's "${k}" has changed, so the app's value is now used; remove this hold`);
            }
          }
        }
        if (Array.isArray(variant.key_inclusions)) {
          const have = new Set(variant.tests.map(lc));
          variant.key_inclusions = variant.key_inclusions.filter((t) => have.has(lc(t)));
        }
        next.push(variant);
      }
    }
    group.variants = next;
  }
  return { data, problems, notes };
}
