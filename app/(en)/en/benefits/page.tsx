import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// English twin of the Greek page: same component, language from the /en layout.
export { default } from "@/app/(el)/benefits/page";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Benefits of Olive Oil",
  description: "Extra virgin olive oil in the Mediterranean diet and tradition: monounsaturated fats, vitamin E and simple everyday habits, from Ellaina in Greece.",
  path: "/benefits",
});
