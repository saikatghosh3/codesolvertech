"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCountUp } from "./useCountUp";

/**
 * The animated headline number.
 *
 * `useInView` with `once: true` gates the count-up so the number stays at
 * "0" until the card scrolls into view, which is also why the initial HTML
 * is server-rendered at 0 and matches the first client render — no
 * hydration mismatch.
 */
export default function CounterValue({
  value,
  duration,
  isDecimal,
}: {
  value: number;
  duration: number;
  isDecimal?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const count = useCountUp({ value, duration, isDecimal, isPlaying: isInView });

  return <span ref={ref}>{count}</span>;
}
