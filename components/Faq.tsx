"use client";

import Link from "@/components/LocaleLink";
import type { Lang } from "@/lib/translations";

// Shared by the shop guide and the B2B pages. Links are written as [text](/path) or [text](#anchor).
const linkClass = "text-secondary underline underline-offset-2 hover:text-bark dark:hover:text-cream";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

const plainText = (text: string) => text.replace(LINK_PATTERN, "$1");

// split() with two capture groups yields: text, label, href, text, …
export function withLinks(text: string) {
  const parts = text.split(LINK_PATTERN);
  return parts.map((part, i) => {
    if (i % 3 === 1) {
      const href = parts[i + 1];
      // In-page anchors stay plain <a>, so they scroll without a route change.
      return href.startsWith("#") ? (
        <a key={i} href={href} className={linkClass}>{part}</a>
      ) : (
        <Link key={i} href={href} className={linkClass}>{part}</Link>
      );
    }
    return i % 3 === 2 ? null : part;
  });
}

type FaqItem = { q: string; a: string };

export const faqJsonLd = (items: FaqItem[], lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
  })),
});

export default function Faq({ heading, items }: { heading: string; items: FaqItem[] }) {
  return (
    <>
      <h2 className="font-heading text-xl font-bold text-bark dark:text-cream sm:text-2xl">{heading}</h2>
      <div className="mt-3 h-px w-8 bg-secondary/50" />
      <div className="mt-6 flex flex-col gap-6">
        {items.map((f) => (
          <div key={f.q}>
            <h3 className="font-body text-[0.9375rem] font-semibold text-bark/85 dark:text-cream/80">{f.q}</h3>
            <p className="mt-1.5 font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60">{withLinks(f.a)}</p>
          </div>
        ))}
      </div>
    </>
  );
}
