import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/register/page";

export const metadata: Metadata = noindexMetadata("Register");
