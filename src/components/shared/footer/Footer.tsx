"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import BrandLogo from "../BrandLogo";
import BrandWordmark from "../BrandWordmark";
import { scrollToDestination } from "../smooth-scroll";
import { getHomeSectionRoute } from "../section-routes";
import { CAPABILITIES, FOOTER_NAV, SOCIAL_CHANNELS, LEGAL_LINKS } from "./footer-data";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pendingScrollRoute = useRef<string | null>(null);
  const pendingScrollHash = useRef<string | null>(null);

  useEffect(() => {
    const updateVisibility = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (pendingScrollRoute.current !== pathname) return;
    pendingScrollRoute.current = null;
    const hash = pendingScrollHash.current;
    pendingScrollHash.current = null;
    scrollToDestination(hash ? `#${hash}` : "");
  }, [pathname]);

  const handleFooterLinkClick = (href: string, event: React.MouseEvent<HTMLAnchorElement>) => {
    const destination = new URL(href, window.location.href);
    const sectionRoute = getHomeSectionRoute(destination.pathname);
    if (sectionRoute) {
      event.preventDefault();
      if (pathname === destination.pathname) {
        scrollToDestination(`#${sectionRoute.sectionId}`);
      } else {
        router.push(destination.pathname, { scroll: false });
      }
      return;
    }

    const isHashLink = href.startsWith("/#");
    const isFullRoute =
      href === "/" ||
      href === "/about" ||
      href === "/privacy" ||
      href === "/terms" ||
      href === "/security";

    if (isHashLink) {
      event.preventDefault();
      const hash = destination.hash;
      if (pathname === "/") {
        scrollToDestination(hash);
      } else {
        pendingScrollRoute.current = "/";
        pendingScrollHash.current = hash.slice(1);
        router.push(href, { scroll: false });
      }
    } else if (isFullRoute) {
      event.preventDefault();
      if (pathname === href) {
        scrollToDestination("");
        return;
      }
      pendingScrollRoute.current = href;
      router.push(href, { scroll: false });
    }
  };

  // Suppress public footer on dashboard routes
  if (pathname?.startsWith("/dashboard")) return null;

  return (
    <>
    <footer className="bg-slate-50 dark:bg-[#07090e] border-t border-slate-200 dark:border-white/5 pt-12 sm:pt-16 pb-8 sm:pb-10 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12 sm:mb-16">
          
          {/* Brand & Mission (Col 1-4) */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-4">
            <Link
              href="/"
              scroll={false}
              onClick={() => scrollToDestination("")}
              className="flex items-center group"
            >
          <BrandLogo size={65} mobileSize={50} priority />
          <BrandWordmark />
        </Link>

            <p className="text-text-muted text-xs sm:text-sm leading-relaxed max-w-sm">
              We design, build, and scale high-performance web applications and digital products that elevate brand authority and deliver measurable growth.
            </p>
          </div>

          {/* Capabilities Links (Col 5-7) */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm text-text-main uppercase tracking-wider mb-4 sm:mb-5">
              Engineering Capabilities
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-text-muted">
              {CAPABILITIES.map((cap) => (
                <li key={cap.label}>
                  <Link href={cap.href} className="hover:text-primary transition-colors">
                    {cap.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links (Col 8-9) */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-sm text-text-main uppercase tracking-wider mb-4 sm:mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-text-muted">
              {FOOTER_NAV.map((nav) => (
                <li key={nav.label}>
                  <Link
                    href={nav.href}
                    scroll={false}
                    onClick={(e) => handleFooterLinkClick(nav.href, e)}
                    className="hover:text-primary transition-colors"
                  >
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels (Col 10-12) */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm text-text-main uppercase tracking-wider mb-4 sm:mb-5">
              Connect With Us
            </h4>
            <p className="text-text-muted text-xs leading-relaxed mb-4">
              Start a conversation with our engineering team, or reach out about an active build.
            </p>
            <div className="flex items-center gap-3 text-text-muted">
              {SOCIAL_CHANNELS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    target={item.target}
                    rel={item.target ? "noopener noreferrer" : undefined}
                    aria-label={item.title}
                    className={`p-2.5 rounded-xl bg-white dark:bg-white/3 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-text-muted hover:bg-slate-50 dark:hover:bg-white/8 shadow-xs transition-colors ${
                      item.hoverClass || "hover:text-primary dark:hover:text-primary"
                    }`}
                    title={item.title}
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-white/5 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} CodeSolverTech. Engineering with integrity and precision.</p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                scroll={false}
                onClick={(e) => handleFooterLinkClick(item.href, e)}
                className="hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
    <button
      type="button"
      aria-label="Scroll to top"
      aria-hidden={!showScrollTop}
      tabIndex={showScrollTop ? 0 : -1}
      title="Scroll to top"
      onClick={() => scrollToDestination("")}
      className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-60 grid size-12 place-items-center rounded-full border border-white/60 bg-primary text-white shadow-[0_8px_24px_rgba(2,132,199,0.35)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(2,132,199,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
        showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
    </>
  );
}
