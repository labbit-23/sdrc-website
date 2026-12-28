"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GA_CONSENT_KEY, loadGa } from "@/lib/ga";

// One small bar, two equal choices. "No thanks" is a full answer: the site works the same and Google Analytics is never loaded.
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let choice = null;
    try { choice = window.localStorage.getItem(GA_CONSENT_KEY); } catch {}
    if (choice === "granted") loadGa();
    else if (!choice) setOpen(true);
  }, []);

  function answer(value) {
    try { window.localStorage.setItem(GA_CONSENT_KEY, value); } catch {}
    setOpen(false);
    if (value === "granted") loadGa();
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Analytics cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_36px_rgba(15,23,42,.18)]">
      <p className="min-w-[220px] flex-1 text-sm text-slate-700">
        May we use cookies to count visits and improve this site? No personal or health details are shared. <Link href="/privacy-policy" className="underline">Privacy policy</Link>
      </p>
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => answer("denied")}>No thanks</Button>
        <Button type="button" size="sm" onClick={() => answer("granted")}>Accept</Button>
      </div>
    </div>
  );
}
