"use client";

import { useEffect, useState } from "react";

interface SectionNavItem {
  id: string;
  title: string;
}

export default function SectionNav({
  ariaLabel,
  sections,
}: {
  ariaLabel: string;
  sections: SectionNavItem[];
}) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");
  const sectionIds = sections.map(({ id }) => id).join(",");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.3) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.3)
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sectionIds.split(",").forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    window.history.replaceState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label={ariaLabel}
      className="rounded-2xl border border-slate-200 bg-white/75 p-5 shadow-sm backdrop-blur lg:sticky lg:top-28 dark:border-white/10 dark:bg-white/[0.03]"
    >
      <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-text-main">
        On this page
      </h2>
      <ul className="space-y-3">
        {sections.map(({ id, title }) => {
          const isActive = activeSection === id;

          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(id);
                }}
                className={`block border-l-2 pl-3 text-sm transition-colors ${
                  isActive
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-text-muted hover:text-primary"
                }`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
