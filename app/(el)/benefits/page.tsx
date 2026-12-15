import type { Metadata } from "next";
import Benefits from "@/components/Benefits";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Τα Οφέλη του Ελαιολάδου",
  description:
    "Το εξαιρετικό παρθένο ελαιόλαδο στη μεσογειακή διατροφή και παράδοση: μονοακόρεστα λιπαρά, βιταμίνη Ε και απλές καθημερινές συνήθειες.",
  path: "/benefits",
});

export default function BenefitsPage() {
  return (
    <main>
      <Benefits />
    </main>
  );
}