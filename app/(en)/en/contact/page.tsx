import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/contact/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Contact",
  description: "Contact Ellaina Olive Oil for orders, wholesale and B2B partnerships — Greek extra virgin olive oil and our own Lianolia from Preveza.",
  path: "/contact",
});
