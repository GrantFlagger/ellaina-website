import type { Metadata, Viewport } from "next";
import RootDocument, { rootMetadata } from "@/components/RootDocument";

// English root layout: every route under /en.
export const metadata: Metadata = rootMetadata("en");

export const viewport: Viewport = {
  themeColor: "#2C4A1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
