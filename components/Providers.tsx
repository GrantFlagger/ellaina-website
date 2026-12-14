"use client";

import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { PRODUCT_PURCHASES_ENABLED } from "@/lib/availability";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/translations";

export default function Providers({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider lang={lang}>
          <AuthProvider>
            <CartProvider>
              {children}
              {PRODUCT_PURCHASES_ENABLED && <CartDrawer />}
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
