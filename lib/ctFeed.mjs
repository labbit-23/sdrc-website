import { APP_BASE } from "./catalogMerge.mjs";
import { ctScans } from "../data/ctScans.js";

// Live price and preparation note for each listed scan, from the app's public catalogue (cached 10 minutes).
// If the app can't be reached, the committed prices in data/ctScans.js are shown.
export async function getCtScans() {
  try {
    const res = await fetch(`${APP_BASE}/api/app/catalog/public/prices?t=${ctScans.map((s) => s.code).join(",")}`, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 600 },
    });
    if (!res.ok) throw new Error(`catalogue ${res.status}`);
    const data = await res.json();
    const by = new Map((data.tests || []).map((t) => [t.code, t]));
    return ctScans.map((s) => {
      const t = by.get(s.code);
      if (!t) console.error(`[ctFeed] ${s.code} (${s.name}) not returned by the app; showing the committed price`);
      return {
        ...s,
        price: t ? Math.round(Number(t.price)) : s.price,
        prep: t && Array.isArray(t.prep) ? t.prep.map((p) => p.text).filter(Boolean) : [],
      };
    });
  } catch (e) {
    console.error("[ctFeed] app catalogue unavailable:", e?.message);
    return ctScans.map((s) => ({ ...s, prep: [] }));
  }
}
