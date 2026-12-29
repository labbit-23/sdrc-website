import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, TwContainer } from "@/components/site/tw-layout";
import { siteConfig } from "@/data/siteConfig";
import { getCtScans } from "@/lib/ctFeed.mjs";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export const revalidate = 600;

export default async function CtScanSecunderabadPage() {
  const ctScans = await getCtScans();
  return (
    <>
      <section className="brochure-bg relative overflow-hidden py-10 md:py-14">
        {/* Decorative, washed-out example CT slices (public domain, no patient or hospital details in the image). */}
        <Image src="/assets/ct-brain-example.webp" alt="" aria-hidden="true" fill priority sizes="100vw" className="pointer-events-none object-cover opacity-[0.09] grayscale" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30" />
        <TwContainer className="relative">
          <div>
          <Chip tone="orange">Imaging</Chip>
          <h1 className="hero-title mt-3 text-slate-800">
            CT Scan in Secunderabad
            <span className="hero-subline text-[var(--sdrc-orange)]">at Jade Arcade, Paradise</span>
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
            SDRC Diagnostics offers multi-slice CT scans at our main centre in Paradise, Secunderabad: brain, sinuses, chest (HRCT) and abdomen, with and without contrast.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button as={Link} href="/tests?q=CT%20scan">Book a CT scan</Button>
            <Button as={Link} href={"https://wa.me/" + siteConfig.internalNotifyNumber} target="_blank" rel="noopener noreferrer" variant="outline" leftIcon={<FaWhatsapp />}>Ask on WhatsApp</Button>
            <Button as={Link} href={"tel:" + siteConfig.phoneTel} variant="outline" leftIcon={<FiPhone />}>Call {siteConfig.phoneDisplay}</Button>
          </div>
          </div>
        </TwContainer>
      </section>

      <TwContainer className="py-10">
        <h2 className="text-xl font-bold text-slate-800">CT scans and prices</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ctScans.map((s) => (
            <Card key={s.name} accent="teal" className="p-4">
              <h3 className="text-sm font-bold text-slate-800">{s.name}</h3>
              <p className="mt-2 text-lg font-bold text-[var(--sdrc-teal-deep)]">{inr(s.price)}</p>
              {s.prep.map((t) => <p key={t} className="mt-2 text-xs text-slate-500">{t}</p>)}
            </Card>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">Prices are indicative. The final price is confirmed at booking. CT scans are done at our centre only; home collection is not available for imaging.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-bold text-slate-800">Before your scan</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">Preparation depends on the scan, and contrast scans have extra steps. We confirm what you need to do when you book. Please bring your doctor&apos;s prescription and any earlier scans or reports.</p>
            <h2 className="mt-5 text-lg font-bold text-slate-800">Your report</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">Reports are shared online, on WhatsApp and in print. We confirm the report timing for your scan at booking.</p>
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-bold text-slate-800">Where and when</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              SDRC Diagnostics, 101, Jade Arcade (Corporate Block), Paradise, MG Road, Secunderabad 500003 (next to Dadus).
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">Monday to Saturday 7:00 AM to 9:00 PM. Sundays and public holidays 7:00 AM to 2:00 PM.</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Book online at <Link href={siteConfig.patientAppUrl} className="font-semibold text-[var(--sdrc-teal-deep)] underline">app.sdrc.in</Link> or in the <Link href="/tests?q=CT%20scan" className="font-semibold text-[var(--sdrc-teal-deep)] underline">test list</Link>. Other imaging we do: <Link href="/services" className="underline">see all services</Link>.
            </p>
          </Card>
        </div>
      </TwContainer>
    </>
  );
}
