"use client";

import { useEffect } from "react";
import { scrollToDestination } from "./smooth-scroll";

export default function SectionRouteScroll({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      scrollToDestination(`#${sectionId}`);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [sectionId]);

  return null;
}
