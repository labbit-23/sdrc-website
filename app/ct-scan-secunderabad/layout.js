import { siteConfig } from "@/data/siteConfig";
import { ctScans } from "@/data/ctScans";

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "CT Scan in Secunderabad | SDRC Diagnostics",
  url: "https://sdrc.in/ct-scan-secunderabad",
  description: "CT scan at SDRC Diagnostics, Jade Arcade, Paradise, Secunderabad: brain, sinuses, facial bone, chest (HRCT) and abdomen, with and without contrast.",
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
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "21:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "07:00", closes: "14:00" },
    ],
  },
  mainEntity: {
    "@type": "ItemList",
    name: "CT scans at SDRC",
    itemListElement: ctScans.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name })),
  },
};

export const metadata = {
  title: "CT Scan in Secunderabad | SDRC Diagnostics, Paradise",
  description:
    "CT scan in Secunderabad at SDRC Diagnostics, Jade Arcade, Paradise: brain, sinuses, facial bone, chest (HRCT) and abdomen, with and without contrast. Prices listed. Book online.",
  alternates: { canonical: "/ct-scan-secunderabad" },
  openGraph: {
    title: "CT Scan in Secunderabad | SDRC Diagnostics",
    description: "Brain, sinuses, chest (HRCT) and abdomen CT scans at Jade Arcade, Paradise. Prices listed; book online.",
    url: "https://sdrc.in/ct-scan-secunderabad",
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
