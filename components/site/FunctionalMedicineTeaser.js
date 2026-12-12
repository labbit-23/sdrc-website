import Link from "next/link";
import { Chip, TwContainer } from "@/components/site/tw-layout";
import { siteConfig } from "@/data/siteConfig";
import { functionalMedicine as fm } from "@/data/functionalMedicine";

// Compact homepage teaser; full goal cards live on /functional-medicine.
export default function FunctionalMedicineTeaser() {
  if (!siteConfig.functionalMedicineEnabled) return null;
  return (
    <section className="py-10">
      <TwContainer>
        <div className="soft-card p-5 md:p-7">
          <Chip>Enquiry only</Chip>
          <h2 className="mt-3 text-xl font-bold text-slate-800 md:text-2xl">{fm.title}</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{fm.intro}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {fm.goals.map((g) => (
              <Link key={g.name} href="/functional-medicine" className="rounded-full border border-[#bfe7e2] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-[var(--sdrc-teal-deep)]">
                {g.name}
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">{fm.disclaimer}</p>
          <Link href="/functional-medicine" className="mt-3 inline-block text-sm font-bold text-[var(--sdrc-teal-deep)] underline">
            See how it works and enquire →
          </Link>
        </div>
      </TwContainer>
    </section>
  );
}
