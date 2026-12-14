import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/GuideArticle";
import JsonLd from "@/components/JsonLd";
import { GUIDES, getGuideById } from "@/lib/guides";
import type { Lang } from "@/lib/translations";
import { localePath } from "@/lib/i18n";
import { SITE_URL, SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/seo";

// Shared by app/(el)/guide/[slug] and app/(en)/en/guide/[slug].
export const guideStaticParams = () => GUIDES.map((g) => ({ slug: g.id }));

export function guideMetadata(slug: string, lang: Lang): Metadata {
  const guide = getGuideById(slug);
  if (!guide) return {};
  return pageMetadata({
    lang,
    title: guide.metaTitle[lang],
    absoluteTitle: true,
    description: guide.metaDescription[lang],
    path: `/guide/${guide.id}`,
    imageAlt: guide.title[lang],
    type: "article",
  });
}

const stripLinks = (t: string) => t.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

export default function GuidePage({ slug, lang }: { slug: string; lang: Lang }) {
  const guide = getGuideById(slug);
  if (!guide) notFound();

  const url = absoluteUrl(localePath(`/guide/${guide.id}`, lang));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title[lang],
      description: guide.metaDescription[lang],
      inLanguage: lang,
      datePublished: guide.published,
      dateModified: guide.updated,
      mainEntityOfPage: url,
      image: absoluteUrl("/og/default.jpg"),
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((f) => ({
        "@type": "Question",
        name: f.q[lang],
        acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a[lang]) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "el" ? "Αρχική" : "Home", item: absoluteUrl(localePath("/", lang)) },
        { "@type": "ListItem", position: 2, name: lang === "el" ? "Οδηγοί" : "Guides", item: absoluteUrl(localePath("/guide", lang)) },
        { "@type": "ListItem", position: 3, name: guide.title[lang], item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="h-20 w-full bg-cream dark:bg-night md:h-24" aria-hidden />
      <main className="bg-cream dark:bg-night">
        <GuideArticle guide={guide} />
      </main>
    </>
  );
}
