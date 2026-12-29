import PackagesPageClient from "@/components/site/PackagesPageClient";
import { getPackageFacts } from "@/lib/packageFacts.mjs";

export const revalidate = 600;

export default async function PackagesPage() {
  const facts = await getPackageFacts();
  return <PackagesPageClient facts={facts} />;
}
