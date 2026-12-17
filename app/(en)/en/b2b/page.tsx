import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/b2b/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Olive Oil Bottling & Packaging for Producers | Ellaina",
  absoluteTitle: true,
  description: "Do you produce olive oil? Ellaina handles the analyses, bottling, packaging and transport, so it reaches your customers ready for the market.",
  path: "/b2b",
});
