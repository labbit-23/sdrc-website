import { getPackageFacts } from "@/lib/packageFacts.mjs";
export async function generateMetadata() {
  const f = await getPackageFacts();
  return {
  title: "Full Body Health Checkup in Secunderabad",
  description: `Full body health checkup in Secunderabad at SDRC Diagnostics, Paradise: Master Health Checkup from ${f.masterPrice} with ${f.masterParameters} parameters, plus cardiac, diabetic, women's and executive packages. Home collection available. Book online.`,
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Full Body Health Checkup in Secunderabad",
    description: `Master Health Checkup from ${f.masterPrice} (${f.masterParameters} parameters) and more health packages at SDRC, Jade Arcade, Paradise, Secunderabad. Book online.`,
    url: "https://www.sdrc.in/packages",
  },
  };
}

export default function Layout({ children }) {
  return children;
}
