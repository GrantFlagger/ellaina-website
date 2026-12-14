import type { Metadata } from "next";
import { noindexMetadata } from "@/lib/seo";

export { default } from "@/app/(el)/checkout/success/page";

export const metadata: Metadata = noindexMetadata("Order Confirmed");
