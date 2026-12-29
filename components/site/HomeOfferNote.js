"use client";

import { useEffect, useState } from "react";
import { activeHomeOffer, homeOfferText } from "@/lib/homeOffer";

// Renders only while the offer is running (checked in the visitor's browser, so no rebuild is needed to retire it).
export default function HomeOfferNote({ className = "", prefix = "" }) {
  const [offer, setOffer] = useState(null);
  useEffect(() => { setOffer(activeHomeOffer()); }, []);
  if (!offer) return null;
  return (
    <p className={className}>
      {prefix}{homeOfferText(offer)}
    </p>
  );
}
