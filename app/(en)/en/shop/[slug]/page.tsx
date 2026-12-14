import type { Metadata } from "next";
import ProductPage, { productMetadata, productStaticParams } from "@/components/pages/ProductPage";

export const generateStaticParams = productStaticParams;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return productMetadata(params.slug, "en");
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProductPage slug={params.slug} lang="en" />;
}
