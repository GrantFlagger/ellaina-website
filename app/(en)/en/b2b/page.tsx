import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/b2b/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "B2B & Wholesale Olive Oil",
  description: "Wholesale olive oil from Greece: Ellaina works with importers, delis, shops and businesses. Genuine Greek extra virgin olive oil, sourced with care.",
  path: "/b2b",
});
