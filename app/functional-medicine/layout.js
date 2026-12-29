import { siteConfig } from "@/data/siteConfig";
import { functionalMedicine as fm } from "@/data/functionalMedicine";

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Functional medicine: IV infusion | SDRC Diagnostics",
  url: "https://www.sdrc.in/functional-medicine",
  description: fm.intro,
  isPartOf: { "@type": "WebSite", name: "SDRC Diagnostics", url: "https://www.sdrc.in" },
  about: {
    "@type": "MedicalBusiness",
    name: "SDRC Diagnostics",
    url: "https://www.sdrc.in",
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
};

export const metadata = {
  title: "Functional Medicine & IV Infusion Enquiry | SDRC Diagnostics Secunderabad",
  description:
    "Enquire about doctor-designed IV infusion plans at SDRC Diagnostics, Secunderabad. Given only after a doctor's assessment, with progress reviewed by repeating relevant tests.",
  alternates: { canonical: "/functional-medicine" },
  openGraph: {
    title: "Functional Medicine: IV Infusion | SDRC Diagnostics",
    description: "Doctor-designed infusion plans, reviewed by repeat testing. Enquire by WhatsApp or call.",
    url: "https://www.sdrc.in/functional-medicine",
  },
};

export default function Layout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      {children}
    </>
  );
}
