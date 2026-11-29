// Limited-time deal on a package variant. Data lives on the variant in health-packages.json:
//   promo: { label, individual_price, starts: "YYYY-MM-DD", ends: "YYYY-MM-DD" }  (dates inclusive, IST)
// individual_price = total of the same tests booked individually at current core rates.
// Off automatically outside the window, or if the numbers do not make a real saving.
export function activePromo(variant, now = new Date()) {
  const p = variant?.promo;
  const price = Number(variant?.price);
  const indiv = Number(p?.individual_price);
  if (!p || !p.starts || !p.ends || !(indiv > price) || !(price > 0)) return null;
  const start = new Date(`${p.starts}T00:00:00+05:30`);
  const end = new Date(`${p.ends}T23:59:59+05:30`);
  if (!(now >= start && now <= end)) return null;
  return {
    label: p.label || "Deal of the Month",
    individual: indiv,
    save: indiv - price,
    percent: Math.floor((1 - price / indiv) * 100),
    endsLabel: end.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }),
  };
}
