"use client";

import { useCallback, useState } from "react";

/**
 * Accordion state.
 *
 * Only one answer can be open at a time and `null` means "all closed", which
 * is what a second click on the open row produces. `toggle` is a stable
 * `useCallback`, so the memoised item below it only re-renders when the open
 * index actually changes — not on every parent render.
 */
export function useFaqAccordion(initialIndex: number | null = 0) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialIndex);

  const toggle = useCallback((index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  }, []);

  return { openIndex, toggle };
}
