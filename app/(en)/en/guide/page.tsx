import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/guide/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Olive Oil Guides: Varieties & Regions",
  description: "Ellaina guides to Greek olive oil: olive varieties, growing regions and practical tips for choosing and storing your olive oil the right way.",
  path: "/guide",
});
