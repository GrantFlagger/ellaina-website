import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/checkout/page";

export const metadata: Metadata = noindexMetadata("Checkout");
