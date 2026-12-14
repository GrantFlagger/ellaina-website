import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import Sustainability from "@/components/Sustainability";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Βιωσιμότητα",
  description:
    "Σεβασμός στη γη και στους ανθρώπους της: δική μας παραγωγή Λιανολιάς στην Πρέβεζα και συνεργασία με παραγωγούς από όλη την Ελλάδα.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <PageTransition>
      <main className="bg-cream dark:bg-night pt-20">
        <Sustainability headingLevel="h1" />
      </main>
    </PageTransition>
  );
}