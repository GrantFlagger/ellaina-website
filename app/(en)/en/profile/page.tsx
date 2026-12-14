import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/profile/page";

export const metadata: Metadata = noindexMetadata("My Account");
