"use client";

import NextLink from "next/link";
import { forwardRef, type ComponentProps } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/i18n";

/** next/link that keeps the visitor in their language (/shop ↔ /en/shop). */
const LocaleLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof NextLink>>(function LocaleLink(
  { href, ...rest },
  ref,
) {
  const { lang } = useLanguage();
  const localized = typeof href === "string" ? localePath(href, lang) : href;
  return <NextLink ref={ref} href={localized} {...rest} />;
});

export default LocaleLink;
