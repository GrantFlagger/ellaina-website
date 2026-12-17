import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/b2b/wholesale/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Wholesale Greek Olive Oil for Shops & Hotels | Ellaina",
  absoluteTitle: true,
  description: "Wholesale Greek extra virgin olive oil for shops, hotels and importers. Koroneiki, cold pressed, with lab analysis. Tell us what you need and get a quote.",
  path: "/b2b/wholesale",
});
