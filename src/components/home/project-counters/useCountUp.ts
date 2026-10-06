"use client";

import { useEffect, useState } from "react";
import { clampProgress, easeOutCubic, formatCount } from "./counter-math";

/**
 * Drives one number from 0 to `value` once, then stops.
 *
 * Kept out of the card component so a card only re-renders its own headline
 * while counting — the four counters animate independently and never share a
 * state update. The animation is driven by `requestAnimationFrame` and the
 * frame handle is cancelled on unmount, so a card scrolled away mid-count
 * cannot set state on a dead component.
 *
 * The global `prefers-reduced-motion` block in globals.css only neutralises
 * CSS animations, so this hook has to honour the query itself: when reduced
 * motion is requested the number snaps straight to its final value.
 */
export function useCountUp({
  value,
  duration,
  isDecimal,
  isPlaying,
}: {
  value: number;
  /** Seconds. */
  duration: number;
  isDecimal?: boolean;
  isPlaying: boolean;
}) {
  const [count, setCount] = useState(() => formatCount(0, isDecimal));

  useEffect(() => {
    if (!isPlaying) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalMs = duration * 1000;
    let startTime: number | null = null;
    let frame = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      if (reducedMotion) {
        setCount(formatCount(value, isDecimal));
        return;
      }

      const progress = clampProgress(timestamp - startTime, totalMs);
      setCount(formatCount(easeOutCubic(progress) * value, isDecimal));

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, value, duration, isDecimal]);

  return count;
}
