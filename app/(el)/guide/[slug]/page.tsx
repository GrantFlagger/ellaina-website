import type { Metadata } from "next";
import GuidePage, { guideMetadata, guideStaticParams } from "@/components/pages/GuidePage";

export const generateStaticParams = guideStaticParams;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return guideMetadata(params.slug, "el");
}

export default function Page({ params }: { params: { slug: string } }) {
  return <GuidePage slug={params.slug} lang="el" />;
}
