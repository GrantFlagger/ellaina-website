import type { Metadata } from "next";
import RecipePage, { recipeMetadata, recipeStaticParams } from "@/components/pages/RecipePage";

export const generateStaticParams = recipeStaticParams;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return recipeMetadata(params.slug, "el");
}

export default function Page({ params }: { params: { slug: string } }) {
  return <RecipePage slug={params.slug} lang="el" />;
}
