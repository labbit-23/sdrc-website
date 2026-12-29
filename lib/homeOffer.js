// Time-boxed free home sample collection offer (same terms as the ads and the Core waiver).
// To extend: change `ends`. To retire: do nothing, it switches itself off after `ends` (IST, inclusive) and every
// mention on the site (home visit page, cart, refund policy) disappears with it. Delete this file and its uses later.
export const homeOffer = {
  starts: "2026-12-28",
  ends: "2027-01-31",
  minBill: 3599,
  pincodes: ["500003", "500016", "500020", "500025", "500026", "500080"],
  radiusKm: 3,
};

export function activeHomeOffer(now = new Date()) {
  const start = new Date(`${homeOffer.starts}T00:00:00+05:30`);
  const end = new Date(`${homeOffer.ends}T23:59:59+05:30`);
  if (!(now >= start && now <= end)) return null;
  return {
    ...homeOffer,
    endsLabel: end.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }),
  };
}

export function homeOfferText(offer) {
  return `Free home sample collection within ${offer.radiusKm} km of Paradise, Secunderabad, on bills of ₹${offer.minBill.toLocaleString("en-IN")} or more. Offer valid until ${offer.endsLabel}.`;
}

// True when this cart and pincode get free collection right now.
export function homeOfferApplies(pincode, subtotal, now = new Date()) {
  const offer = activeHomeOffer(now);
  return !!offer && offer.pincodes.includes(String(pincode || "").trim()) && Number(subtotal) >= offer.minBill;
}
