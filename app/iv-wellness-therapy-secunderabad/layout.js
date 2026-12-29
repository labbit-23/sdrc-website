import { siteConfig } from "@/data/siteConfig";
import { ivFaq } from "@/data/functionalMedicine";

const faq = ivFaq(siteConfig.phoneDisplay);

const pageSchema = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "IV Wellness and Vitamin Therapy in Secunderabad | SDRC Diagnostics",
    url: "https://sdrc.in/iv-wellness-therapy-secunderabad",
    description: "Doctor-led IV wellness and vitamin therapy at SDRC Diagnostics, Paradise, Secunderabad. Starts with a health panel and doctor review. Enquiry only.",
    isPartOf: { "@type": "WebSite", name: "SDRC Diagnostics", url: "https://sdrc.in" },
    about: {
      "@type": "MedicalBusiness",
      name: "SDRC Diagnostics",
      url: "https://sdrc.in",
      telephone: siteConfig.phoneSchema,
      address: {
        "@type": "PostalAddress",
        streetAddress: "101, Jade Arcade (Corporate Block), Paradise, MG Road",
        addressLocality: "Secunderabad",
        addressRegion: "Telangana",
        postalCode: "500003",
        addressCountry: "IN",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export const metadata = {
  title: "IV Wellness & Vitamin Therapy in Secunderabad | SDRC Diagnostics",
  description:
    "Doctor-led IV wellness and vitamin therapy in Secunderabad at SDRC, Paradise. Starts with a health panel and a doctor's review. IV therapy from ₹7,999. Enquire on WhatsApp.",
  alternates: { canonical: "/iv-wellness-therapy-secunderabad" },
  openGraph: {
    title: "IV Wellness & Vitamin Therapy in Secunderabad | SDRC Diagnostics",
    description: "Doctor-led IV therapy plans after a health panel and review. Enquire by WhatsApp or call.",
    url: "https://sdrc.in/iv-wellness-therapy-secunderabad",
  },
};

export default function Layout({ children }) {
  return (
    <>
      {pageSchema.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      {children}
    </>
  );
}
