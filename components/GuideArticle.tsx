"use client";

import Link from "@/components/LocaleLink";
import { Fragment, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Guide } from "@/lib/guides";

// Renders [text](/path) inline links inside guide paragraphs.
function withLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={last}>{text.slice(last, m.index)}</Fragment>);
    parts.push(
      <Link key={m.index} href={m[2]} className="text-secondary underline underline-offset-2 hover:text-bark dark:hover:text-cream">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={last}>{text.slice(last)}</Fragment>);
  return parts;
}

const body = "font-body text-[0.9375rem] leading-relaxed text-bark/70 dark:text-cream/60";

export default function GuideArticle({ guide }: { guide: Guide }) {
  const { lang } = useLanguage();
  const l = lang as "el" | "en";

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <nav className="font-body text-xs text-bark/55 dark:text-cream/45" aria-label="Breadcrumb">
        <Link href="/guide" className="hover:text-secondary">{l === "el" ? "Οδηγοί" : "Guides"}</Link>
      </nav>
      <p className="mt-4 font-body text-xs font-semibold uppercase tracking-[0.26em] text-secondary">{guide.eyebrow[l]}</p>
      <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-bark dark:text-cream sm:text-4xl">{guide.title[l]}</h1>
      <div className="mt-6 h-px w-12 bg-secondary" />
      <p className="mt-6 font-body text-base leading-relaxed text-bark/80 dark:text-cream/70">{guide.lede[l]}</p>

      {guide.sections.map((s) => (
        <section key={s.heading.en} className="mt-12">
          <h2 className="font-heading text-xl font-bold text-bark dark:text-cream">{s.heading[l]}</h2>
          <div className="mt-3 h-px w-8 bg-secondary/50" />
          {s.paragraphs[l].map((p, i) => (
            <p key={i} className={`mt-4 ${body}`}>{withLinks(p)}</p>
          ))}
        </section>
      ))}

      <section className="mt-14">
        <h2 className="font-heading text-xl font-bold text-bark dark:text-cream">
          {l === "el" ? "Συχνές ερωτήσεις" : "Frequently asked questions"}
        </h2>
        <div className="mt-3 h-px w-8 bg-secondary/50" />
        <div className="mt-5 flex flex-col gap-5">
          {guide.faq.map((f) => (
            <div key={f.q.en}>
              <h3 className="font-body text-sm font-semibold text-bark/85 dark:text-cream/75">{f.q[l]}</h3>
              <p className={`mt-1 ${body}`}>{f.a[l]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 rounded-2xl border border-light/80 bg-cream/50 p-7 dark:border-white/8 dark:bg-night-subtle">
        <h2 className="font-heading text-lg font-bold text-bark dark:text-cream">
          {l === "el" ? "Θέλεις να μάθεις περισσότερα;" : "Want to know more?"}
        </h2>
        <p className="mt-2 font-body text-sm leading-relaxed text-bark/65 dark:text-cream/55">
          {withLinks(
            l === "el"
              ? "Δες το ελαιόλαδο που διαθέτουμε στο [κατάστημα](/shop), τη [χονδρική](/b2b/wholesale) ή [γράψε μας](/contact)."
              : "See the olive oil in our [shop](/shop), our [wholesale page](/b2b/wholesale), or [write to us](/contact).",
          )}
        </p>
      </div>
    </article>
  );
}
