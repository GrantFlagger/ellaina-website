import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCT_SIZES } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/translations";
import { localePath } from "@/lib/i18n";
import { SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/seo";
import { PRODUCT_PURCHASES_ENABLED } from "@/lib/availability";

// Shared by app/(el)/shop/[slug] and app/(en)/en/shop/[slug].
export const productStaticParams = () => PRODUCT_SIZES.map((size) => ({ slug: size.id }));

export function productMetadata(slug: string, lang: Lang): Metadata {
  const size = PRODUCT_SIZES.find((s) => s.id === slug);
  if (!size) return {};
  return pageMetadata({
    lang,
    title:
      lang === "el"
        ? `${size.volume} Εξαιρετικό Παρθένο Ελαιόλαδο`
        : `${size.volume} Greek Extra Virgin Olive Oil`,
    description:
      lang === "el"
        ? `${size.name.el} — Ellaina ${size.volume}: εξαιρετικό παρθένο ελαιόλαδο Κορωνέικης, ψυχρής έκθλιψης, με οξύτητα 0,24%, από την Ελλάδα. ${size.price}.`
        : `Ellaina ${size.volume}: Koroneiki extra virgin olive oil from Greece, cold pressed, acidity 0.24%, with full lab analysis and nutrition facts. ${size.price}.`,
    path: `/shop/${size.id}`,
    image: `/og/products/${size.id}.jpg`,
    imageAlt: `Ellaina Extra Virgin Olive Oil ${size.volume}`,
  });
}

export default function ProductPage({ slug, lang }: { slug: string; lang: Lang }) {
  const size = PRODUCT_SIZES.find((s) => s.id === slug);
  if (!size) notFound();

  const url = absoluteUrl(localePath(`/shop/${size.id}`, lang));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `Ellaina Extra Virgin Olive Oil ${size.volume}`,
      description: size.descriptor[lang],
      sku: size.id,
      image: [absoluteUrl(size.image ?? `/og/products/${size.id}.jpg`)],
      brand: { "@type": "Brand", name: "Ellaina" },
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "EUR",
        price: size.priceNum.toFixed(2),
        itemCondition: "https://schema.org/NewCondition",
        // Static catalogue has no stock flag; mirror the site-wide purchase flag.
        availability: PRODUCT_PURCHASES_ENABLED ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        seller: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "el" ? "Αρχική" : "Home", item: absoluteUrl(localePath("/", lang)) },
        { "@type": "ListItem", position: 2, name: lang === "el" ? "Κατάστημα" : "Shop", item: absoluteUrl(localePath("/shop", lang)) },
        { "@type": "ListItem", position: 3, name: size.volume, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <ProductDetail size={size} />
      </main>
    </>
  );
}
