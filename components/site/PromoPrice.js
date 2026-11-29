"use client";

import { useEffect, useState } from "react";
import { activePromo } from "@/lib/promo";

const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

// Strike-through "if booked individually" figure plus deal badge. Renders nothing outside the promo window.
// Evaluated after mount so the server-rendered page never disagrees with the visitor's clock.
export default function PromoPrice({ variant, className = "" }) {
  const [promo, setPromo] = useState(null);
  useEffect(() => { setPromo(activePromo(variant)); }, [variant]);
  if (!promo) return null;
  return (
    <div className={className}>
      <p className="text-xs text-slate-500">
        <s>{inr(promo.individual)}</s> if booked individually
      </p>
      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
        <span className="rounded-full bg-[var(--sdrc-orange)] px-2 py-0.5 text-white">{promo.label}</span>
        <span className="text-green-700">{promo.percent}% off · Save {inr(promo.save)}</span>
      </p>
      <p className="mt-0.5 text-[11px] text-slate-500">Offer till {promo.endsLabel}</p>
    </div>
  );
}
