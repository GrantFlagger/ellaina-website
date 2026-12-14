import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/privacy/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Privacy Policy",
  description: "How Ellaina Olive Oil collects, uses and protects your personal data when you visit or order from us, and which rights you have over it.",
  path: "/privacy",
});
