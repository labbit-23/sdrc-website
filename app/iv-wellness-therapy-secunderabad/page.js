import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, TwContainer } from "@/components/site/tw-layout";
import { siteConfig } from "@/data/siteConfig";
import { functionalMedicine as fm, ivFaq } from "@/data/functionalMedicine";

export default function IvWellnessPage() {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(fm.waMessage(""))}`;
  const faq = ivFaq(siteConfig.phoneDisplay);
  return (
    <>
      <section className="brochure-bg py-10 md:py-14">
        <TwContainer>
          <Chip>Enquiry only</Chip>
          <h1 className="hero-title mt-3 text-slate-800">
            IV Wellness &amp; Vitamin Therapy in Secunderabad
            <span className="hero-subline text-[var(--sdrc-orange)]">Doctor-led, at SDRC Paradise</span>
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">{fm.intro}</p>
          <p className="mt-3 text-sm text-slate-600">Your plan is assessed and overseen by our Functional Medicine Consultant.</p>
          <p className="mt-3 text-base font-semibold text-slate-800">IV therapy starts at ₹{fm.startsAt.toLocaleString("en-IN")}. The final price depends on your plan and is confirmed after the doctor&apos;s assessment.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button as={Link} href={wa} target="_blank" rel="noopener noreferrer" leftIcon={<FaWhatsapp />}>Ask on WhatsApp</Button>
            <Button as={Link} href={"tel:" + siteConfig.phoneTel} variant="outline" leftIcon={<FiPhone />}>Call {siteConfig.phoneDisplay}</Button>
          </div>
        </TwContainer>
      </section>

      <TwContainer className="py-10">
        <Card accent="orange" className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Start with the {fm.precursor.packageName}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-700">{fm.precursor.text}</p>
          <p className="mt-2 text-sm text-slate-600">The {fm.precursor.packageName} is ₹{fm.precursor.price.toLocaleString("en-IN")} and covers {fm.precursor.parameters} parameters. The final price is confirmed at booking.</p>
          <div className="mt-4"><Button as={Link} href="/packages" size="sm">See the package</Button></div>
        </Card>

        <h2 className="mt-10 text-xl font-bold text-slate-800">How it works</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-4">
          {fm.steps.map((step, i) => (
            <li key={step} className="soft-card p-4">
              <span className="text-xs font-bold text-[var(--sdrc-orange)]">Step {i + 1}</span>
              <p className="mt-1 text-sm font-semibold text-slate-800">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-slate-600">{fm.testsNote} Sessions are held at an SDRC centre. Tell the doctor about your medical history, medicines, allergies and any pregnancy.</p>

        <h2 className="mt-10 text-xl font-bold text-slate-800">What plans are for</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {fm.goals.map((g) => (
            <Card key={g.name} accent="teal" className="p-5">
              <h3 className="text-lg font-bold text-slate-800">{g.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700"><span className="font-semibold">Aim: </span>{g.aim}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-700">How progress is reviewed: </span>{g.review}</p>
            </Card>
          ))}
        </div>

        <h2 className="mt-10 text-xl font-bold text-slate-800">Questions</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {faq.map(([q, a]) => (
            <Card key={q} className="p-5">
              <h3 className="text-sm font-bold text-slate-800">{q}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{a}</p>
            </Card>
          ))}
        </div>

        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">{fm.disclaimer}</p>
        <p className="mt-4 text-sm text-slate-600">See also <Link href="/functional-medicine" className="font-semibold text-[var(--sdrc-teal-deep)] underline">functional medicine and IV infusion</Link>. SDRC Diagnostics, 101 Jade Arcade, Paradise, MG Road, Secunderabad. Monday to Saturday 7:00 AM to 9:00 PM, Sundays and public holidays 7:00 AM to 2:00 PM.</p>
      </TwContainer>
    </>
  );
}
