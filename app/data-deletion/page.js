import Link from "next/link";
import { TwContainer } from "@/components/site/tw-layout";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: "Data Deletion Requests | SDRC Diagnostics",
  description: "How to ask SDRC Diagnostics to delete your personal data and your WhatsApp, Instagram or Messenger enquiry messages.",
  alternates: { canonical: "/data-deletion" },
};

const steps = [
  "Email support@sdrc.in (or info@sdrc.in) from the email address linked to your account, or message us from the WhatsApp number you used with SDRC.",
  "Tell us your name and the mobile number or email you used, and whether you want us to delete your enquiry messages, your personal data, or both.",
  "We confirm who you are, so that nobody can delete someone else's data.",
  "We delete your enquiry messages and any personal data we do not need to keep, and tell you what we must keep by law.",
];

export default function DataDeletionPage() {
  return (
    <>
      <section className="brochure-bg py-10 md:py-14">
        <TwContainer>
          <h1 className="hero-title text-slate-800">Data Deletion Requests</h1>
          <p className="mt-3 text-sm text-slate-600">
            How to ask SDRC Diagnostics LLP to delete your personal data and your messages.
          </p>
        </TwContainer>
      </section>

      <TwContainer className="py-10">
        <div className="soft-card flex flex-col gap-6 p-5 md:p-8">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">How to ask</h2>
            <ol className="mt-2 flex flex-col gap-2">
              {steps.map((step, i) => (
                <li key={step} className="text-sm leading-7 text-slate-700"><span className="mr-2 font-bold">{i + 1}.</span>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">What we delete, and what we must keep</h2>
            <ul className="mt-2 flex flex-col gap-2">
              <li className="text-sm leading-7 text-slate-700">• Enquiry messages on WhatsApp, Instagram and Messenger are deleted after 12 months in any case. You can ask us to delete them sooner.</li>
              <li className="text-sm leading-7 text-slate-700">• Medical records and reports that the law requires a diagnostic laboratory to keep stay with us for the period the law requires, then are deleted or anonymised. See sections 9 and 13 of our <Link href="/privacy-policy" className="text-[var(--sdrc-teal-deep)] underline">Privacy Policy</Link>.</li>
              <li className="text-sm leading-7 text-slate-700">• Messages stored by Meta (WhatsApp, Instagram, Messenger) are controlled by Meta. You can delete them in the app, and Meta&apos;s privacy policy applies to them.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">How long it takes</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              We acknowledge your request within 7 working days and complete it within 30 working days.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Contact</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Grievance Officer and Data Protection Officer: Rency Varghese, SDRC Diagnostics LLP.<br />
              Email: <Link href="mailto:support@sdrc.in" className="text-[var(--sdrc-teal-deep)] underline">support@sdrc.in</Link> · Phone: <Link href={"tel:" + siteConfig.phoneTel} className="text-[var(--sdrc-teal-deep)] underline">{siteConfig.phoneDisplay}</Link><br />
              Address: 101, Jade Arcade (Corporate Block), Paradise, MG Road, Secunderabad 500003.
            </p>
          </div>
        </div>
      </TwContainer>
    </>
  );
}
