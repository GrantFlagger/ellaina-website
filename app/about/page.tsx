import type { Metadata } from "next";
import About from "@/components/About";
import WhyEllaina from "@/components/WhyEllaina";
import Sustainability from "@/components/Sustainability";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Η Ιστορία & οι Αξίες μας",
  description:
    "Ελαιόλαδο από ολόκληρη την Ελλάδα — και δική μας παραγωγή Λιανολιάς στην Πρέβεζα. Γνώρισε την οικογένεια πίσω από την Ellaina.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <About headingLevel="h1" />
      <WhyEllaina />
      <Sustainability />
    </main>
  );
}