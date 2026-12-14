import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Ellaina — Greek Extra Virgin Olive Oil",
  description: "Koroneiki extra virgin olive oil from Greece. Cold pressed, acidity 0.24%, certified by an accredited laboratory. Available in 500 ml, 750 ml and 5 L.",
  path: "/",
  absoluteTitle: true,
});
