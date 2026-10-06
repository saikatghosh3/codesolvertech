"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// React 19 / Next.js 16+ emits a false-positive console error overlay for next-themes' inline theme hydration script tag.
if (process.env.NODE_ENV === "development") {
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    const message = args
      .map((a) => (typeof a === "string" ? a : a instanceof Error ? a.message : ""))
      .join(" ");
    if (
      message.includes("Encountered a script tag") ||
      message.includes("data-gr-ext-installed") ||
      message.includes("data-new-gr-c-s-check-loaded") ||
      (message.includes("hydrated but some attributes") && message.includes("extension"))
    ) {
      return;
    }
    origError.apply(console, args);
  };
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
