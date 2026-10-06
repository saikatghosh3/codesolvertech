"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "../ThemeToggle";
import BrandLogo from "../BrandLogo";
import BrandWordmark from "../BrandWordmark";
import { cancelActiveScroll, scrollToDestination } from "../smooth-scroll";
import { getHomeSectionRoute } from "../section-routes";
import { NAV_LINKS, NAV_SECTIONS } from "./navbar-data";

export default function Navbar() {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const pendingScrollRef = useRef<{ pathname: string; hash: string } | null>(null);
  const isOpen = openPathname === pathname;

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    setOpenPathname(null);

    const destination = new URL(href, window.location.href);
    const destinationUrl = `${destination.pathname}${destination.search}${destination.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const sectionRoute = getHomeSectionRoute(destination.pathname);
    const targetHash = destination.hash || (sectionRoute ? `#${sectionRoute.sectionId}` : "");

    if (destination.pathname === pathname) {
      pendingScrollRef.current = null;
      if (destinationUrl !== currentUrl) {
        router.push(destinationUrl, { scroll: false });
      }
      window.requestAnimationFrame(() => scrollToDestination(targetHash));
      return;
    }

    pendingScrollRef.current = sectionRoute
      ? null
      : { pathname: destination.pathname, hash: targetHash };
    router.push(destinationUrl, { scroll: false });
  };

  useEffect(() => {
    const cancelOnUserInput = () => cancelActiveScroll();
    const cancelOnKey = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        cancelActiveScroll();
      }
    };

    window.addEventListener("wheel", cancelOnUserInput, { passive: true });
    window.addEventListener("touchstart", cancelOnUserInput, { passive: true });
    window.addEventListener("pointerdown", cancelOnUserInput, { passive: true });
    window.addEventListener("keydown", cancelOnKey);

    return () => {
      window.removeEventListener("wheel", cancelOnUserInput);
      window.removeEventListener("touchstart", cancelOnUserInput);
      window.removeEventListener("pointerdown", cancelOnUserInput);
      window.removeEventListener("keydown", cancelOnKey);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null
    );
    if (!sections.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        setActiveSection(NAV_SECTIONS.find((id) => visible.has(id)) ?? "");
      },
      { rootMargin: "-240px 0px 0px 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const pendingScroll = pendingScrollRef.current;
    if (!pendingScroll || pendingScroll.pathname !== pathname) return;

    pendingScrollRef.current = null;
    const frame = window.requestAnimationFrame(() => scrollToDestination(pendingScroll.hash));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  if (pathname?.startsWith("/dashboard")) return null;

  const isLinkActive = (href: string) => {
    if (pathname.startsWith("/about")) return href === "/about";
    if (pathname.startsWith("/projects/")) return href === "/projects";
    if (pathname === "/") {
      if (href === "/") return activeSection === "";
    }
    return pathname === href;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2 sm:px-6 sm:pt-2">
      <div
        className={`navbar-shell relative mx-auto w-full max-w-7xl transition-[background-color,border-color,box-shadow,backdrop-filter,transform] duration-300 ease-out ${
          isScrolled ? "navbar-glass navbar-scrolled" : "navbar-top"
        }`}
      >
        <div className="flex min-w-0 items-center justify-between gap-3 px-3 py-2 sm:px-4">
          <Link
            href="/"
            scroll={false}
            onClick={(event) => handleNavigation(event, "/")}
            className="group flex min-w-0 shrink-0 items-center gap-1.5"
            aria-label="CodeSolverTech home"
          >
            <BrandLogo
              size={65}
              mobileSize={50}
              priority
            />
            <BrandWordmark compactOnMobile />
          </Link>

          <div className="ml-auto hidden items-center gap-3 lg:mr-36 lg:flex xl:mr-48">
            <nav
              className="nav-pill absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 p-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    scroll={false}
                    onClick={(event) => handleNavigation(event, link.href)}
                    className={`nav-link relative rounded-full px-1 py-2 text-xs font-medium transition-all duration-200 xl:px-3.5 xl:text-sm ${
                      active ? "is-active text-primary font-semibold" : "text-text-muted hover:text-text-main"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center border-l border-sky-500/20 pl-1 dark:border-cyan-400/20">
              <ThemeToggle />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <ThemeToggle />
            <button
              className="nav-menu-trigger rounded-xl p-2 text-text-main transition-colors"
              onClick={() => setOpenPathname(isOpen ? null : pathname)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="navbar-sheet absolute left-0 right-0 top-[calc(100%+0.55rem)] flex flex-col gap-1.5 p-3 lg:hidden"
              aria-label="Mobile navigation"
            >

              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    scroll={false}
                    onClick={(event) => handleNavigation(event, link.href)}
                    className={`nav-mobile-link block rounded-xl px-3.5 py-3 text-xl font-bold transition-all ${
                      active ? "is-active text-primary font-semibold" : "text-text-muted hover:text-text-main"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}