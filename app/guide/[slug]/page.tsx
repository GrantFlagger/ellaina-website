import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/GuideArticle";
import JsonLd from "@/components/JsonLd";
import { GUIDES, getGuideById } from "@/lib/guides";
import { SITE_URL, SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = getGuideById(params.slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle.el,
    absoluteTitle: true,
    description: guide.metaDescription.el,
    path: `/guide/${guide.id}`,
    imageAlt: guide.title.el,
    type: "article",
  });
}

const stripLinks = (t: string) => t.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = getGuideById(params.slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/guide/${guide.id}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title.el,
      description: guide.metaDescription.el,
      inLanguage: "el",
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
        name: f.q.el,
        acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a.el) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Αρχική", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Οδηγοί", item: absoluteUrl("/guide") },
        { "@type": "ListItem", position: 3, name: guide.title.el, item: url },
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
