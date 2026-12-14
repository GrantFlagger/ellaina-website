import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/forgot-password/page";

export const metadata: Metadata = noindexMetadata("Forgot Password");
