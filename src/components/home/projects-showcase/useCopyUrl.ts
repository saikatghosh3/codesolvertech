"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/src/components/shared/ToastProvider";

const RESET_DELAY_MS = 2500;

/**
 * Clipboard write with toast feedback and a self-clearing "copied" flag.
 *
 * The async clipboard API is used when available; the textarea fallback
 * covers insecure contexts. The reset timer is tracked so an unmount
 * mid-countdown can never set state on a dead component.
 */
export function useCopyUrl() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();

  const scheduleReset = useCallback(() => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), RESET_DELAY_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copyUrl = useCallback(
    async (url: string) => {
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = url;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        setCopied(true);
        toast.success("Live URL copied to clipboard!");
        scheduleReset();
      } catch {
        toast.error("Failed to copy URL");
      }
    },
    [toast, scheduleReset]
  );

  return { copied, copyUrl };
}
