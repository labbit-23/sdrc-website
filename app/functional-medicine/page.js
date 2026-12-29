import Link from "next/link";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, TwContainer } from "@/components/site/tw-layout";
import { siteConfig } from "@/data/siteConfig";
import { functionalMedicine as fm } from "@/data/functionalMedicine";

export default function FunctionalMedicinePage() {
  if (!siteConfig.functionalMedicineEnabled) notFound();
  const wa = (goal) => `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(fm.waMessage(goal))}`;
  return (
    <>
      <section className="brochure-bg py-10 md:py-14">
        <TwContainer>
          <Chip>Enquiry only</Chip>
          <h1 className="hero-title mt-3 text-slate-800">{fm.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">{fm.intro}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button as={Link} href={wa("")} target="_blank" rel="noopener noreferrer" leftIcon={<FaWhatsapp />}>Ask on WhatsApp</Button>
            <Button as={Link} href={"tel:" + siteConfig.phoneTel} variant="outline" leftIcon={<FiPhone />}>Call {siteConfig.phoneDisplay}</Button>
          </div>
        </TwContainer>
      </section>

      <TwContainer className="py-10">
        <h2 className="text-xl font-bold text-slate-800">How it works</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-4">
          {fm.steps.map((step, i) => (
            <li key={step} className="soft-card p-4">
              <span className="text-xs font-bold text-[var(--sdrc-orange)]">Step {i + 1}</span>
              <p className="mt-1 text-sm font-semibold text-slate-800">{step}</p>
            </li>
          ))}
        </ol>

        <Card accent="orange" className="mt-10 p-5">
          <h2 className="text-lg font-bold text-slate-800">Start with the Advanced Preventive Health Panel</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">{fm.precursor.text}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button as={Link} href="/packages" size="sm">See the {fm.precursor.packageName}</Button>
            <Button as={Link} href="/iv-wellness-therapy-secunderabad" size="sm" variant="outline">IV wellness therapy in Secunderabad</Button>
          </div>
        </Card>

        <h2 className="mt-10 text-xl font-bold text-slate-800">Choose your goal</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {fm.goals.map((g) => (
            <Card key={g.name} accent="teal" className="flex flex-col p-5">
              <h3 className="text-lg font-bold text-slate-800">{g.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700"><span className="font-semibold">Aim: </span>{g.aim}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-700">How progress is reviewed: </span>{g.review}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <Button as={Link} href={wa(g.name)} target="_blank" rel="noopener noreferrer" size="sm" leftIcon={<FaWhatsapp />}>Ask on WhatsApp</Button>
                <Button as={Link} href={"tel:" + siteConfig.phoneTel} size="sm" variant="outline" leftIcon={<FiPhone />}>Call</Button>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">{fm.testsNote}</p>
        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">{fm.disclaimer}</p>
      </TwContainer>
    </>
  );
}
