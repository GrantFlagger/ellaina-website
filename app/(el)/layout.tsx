import type { Metadata, Viewport } from "next";
import RootDocument, { rootMetadata } from "@/components/RootDocument";

// Greek root layout: every route outside /en.
export const metadata: Metadata = rootMetadata("el");

export const viewport: Viewport = {
  themeColor: "#2C4A1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="el">{children}</RootDocument>;
}
