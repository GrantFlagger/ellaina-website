import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/login/page";

export const metadata: Metadata = noindexMetadata("Sign In");
