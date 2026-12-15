import type { Metadata } from "next";
import Benefits from "@/components/Benefits";
import BenefitsGuide from "@/components/BenefitsGuide";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Οφέλη Ελαιολάδου: Χρήση, Φύλαξη & Διατροφή | Ellaina",
  absoluteTitle: true,
  description:
    "Τα οφέλη του ελαιολάδου με απλά λόγια: τι σημαίνει εξαιρετικό παρθένο, ωμό ή στο μαγείρεμα, πώς φυλάσσεται και απαντήσεις σε συχνές ερωτήσεις.",
  path: "/benefits",
});

export default function BenefitsPage() {
  return (
    <main>
      <Benefits />
      <BenefitsGuide />
    </main>
  );
}