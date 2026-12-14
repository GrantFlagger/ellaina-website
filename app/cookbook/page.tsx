import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import Cookbook from "@/components/Cookbook";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Συνταγές με Ελαιόλαδο",
  description:
    "Μεσογειακές συνταγές με ελαιόλαδο: λαδόπιτα, μπριάμ, χωριάτικη, ντάκος, χούμους και άλλα. Μαγειρέψτε με Ellaina — νιώστε την Ελλάδα.",
  path: "/cookbook",
});

export default function CookbookPage() {
  return (
    <PageTransition>
      <main className="bg-cream dark:bg-night pt-20">
        <Cookbook />
      </main>
    </PageTransition>
  );
}