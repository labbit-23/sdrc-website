import healthPackages from "../data/health-packages.json" with { type: "json" };
import { fetchAppPackages, mergeFromApp } from "./catalogMerge.mjs";

// Headline numbers for page copy and metadata (Master Health Checkup price and parameters, price range).
// Read from the app's catalogue, cached 10 minutes; falls back to the committed file if the app can't be reached.
export async function getPackageFacts() {
  let data = healthPackages;
  try {
    const apps = await fetchAppPackages({ next: { revalidate: 600 } });
    data = mergeFromApp(healthPackages, apps).data;
  } catch (e) {
    console.error("[packageFacts] app catalogue unavailable, using the committed file:", e?.message);
  }
  const variants = data.packages.flatMap((g) => g.variants);
  const master = variants.find((v) => v.name === "Master Home");
  const prices = variants.map((v) => v.price).filter((p) => Number.isFinite(p));
  const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
  return {
    masterPrice: inr(master.price),
    masterParameters: master.parameters,
    minPrice: inr(Math.min(...prices)),
    maxPrice: inr(Math.max(...prices)),
  };
}
