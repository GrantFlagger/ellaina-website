"use client";

import { useEffect, useState } from "react";
import { isChristmasSeason } from "@/lib/seasonal";

/*
 * Client-only check of the Christmas window. Starts as false so the
 * prerendered HTML and the first client render match (no hydration
 * mismatch), then flips on after mount when the visitor's date is in season.
 */
export function useChristmasSeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isChristmasSeason());
  }, []);

  return active;
}
