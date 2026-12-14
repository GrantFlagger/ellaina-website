import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/sustainability/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Sustainability",
  description: "Respect for the land and its people: our own Lianolia production in Preveza, and partnerships with olive oil producers from all over Greece.",
  path: "/sustainability",
});
