import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/reset-password/page";

export const metadata: Metadata = noindexMetadata("New Password");
