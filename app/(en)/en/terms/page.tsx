import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/terms/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Terms of Use",
  description: "The terms of use of ellainaoliveoil.com and the terms of sale of the Ellaina Olive Oil online shop — everything you need to know before ordering.",
  path: "/terms",
});
