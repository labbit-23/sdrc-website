// Time-boxed free home sample collection offer. The site only STATES the offer; eligibility and the waiver are decided by
// Core and shown in the app at booking, so no pincode list or price maths is repeated here.
// To extend: change `ends`. To retire: do nothing, it switches itself off after `ends` (IST, inclusive) and every
// mention on the site (home visit page, cart, refund policy) disappears with it. Delete this file and its uses later.
export const homeOffer = {
  starts: "2026-12-28",
  ends: "2027-01-31",
  minBill: 3599,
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
  return `Free home sample collection on bills of ₹${offer.minBill.toLocaleString("en-IN")} or more, in selected areas near Paradise, Secunderabad. Offer valid until ${offer.endsLabel}. Eligibility is confirmed when you book.`;
}
