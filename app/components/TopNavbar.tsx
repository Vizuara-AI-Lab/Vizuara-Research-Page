"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import AnnouncementBanner, { type AnnouncementDetails } from "./AnnouncementBanner";
import AAAIAnnouncement from "./AAAIAnnouncement";
import NeurIPSAnnouncement from "./NeurIPSAnnouncement";

// Bump when the banner gets new news, so people who dismissed the old one see it.
const BANNER_KEY = "vizuara-banner-dec26-dismissed";
const POPUP_KEY = "vizuara-aaai27-popup-seen";

const nav = [
  { label: "Team", href: "/team" },
  { label: "Programs", href: "/#programs" },
  { label: "Publications", href: "/publications" },
  { label: "Upcoming Venues", href: "/upcoming-venues" },
  { label: "FAQ", href: "/faq" },
];

export default function TopNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(true);
  const [details, setDetails] = useState<AnnouncementDetails | null>(null);

  // Read the dismissal flag after mount (localStorage is client-only), then slide the banner in.
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(BANNER_KEY) === "1";
    } catch {}
    if (dismissed) return;
    const t = setTimeout(() => setBannerDismissed(false), 300);
    return () => clearTimeout(t);
  }, []);

  const dismissBanner = () => {
    setBannerDismissed(true);
    try {
      localStorage.setItem(BANNER_KEY, "1");
    } catch {}
  };

  // Open the AAAI pop-up once per browser session, shortly after the hero has painted.
  useEffect(() => {
    if (pathname !== "/") return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(POPUP_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setDetails((d) => d ?? "aaai"), 900);
    return () => clearTimeout(t);
  }, [pathname]);

  const closeDetails = useCallback(() => {
    setDetails(null);
    try {
      sessionStorage.setItem(POPUP_KEY, "1");
    } catch {}
  }, []);

  // Banner only on the landing page, and it tucks away once the page scrolls.
  const showBanner = pathname === "/" && !bannerDismissed && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
    <AnimatePresence initial={false}>
      {showBanner && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden"
        >
          <AnnouncementBanner onClose={dismissBanner} onOpenDetails={setDetails} />
        </motion.div>
      )}
    </AnimatePresence>
    <nav
      className={`transition-all duration-300 ${
        scrolled
          ? "h-14 bg-bg/60 backdrop-blur-xl border-b border-border/60 shadow-sm"
          : "h-16 bg-transparent"
      }`}
    >
      <div className="h-full mx-auto w-full max-w-7xl px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Vizuara" className="h-8" />
          <span className="text-lg font-bold text-fg tracking-tight hidden sm:inline">
            Vizuara
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-[17px] text-fg-muted hover:text-fg transition-colors rounded-md hover:bg-surface-alt/50 cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          <div className="ml-3 pl-3 border-l border-border">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-surface-alt transition-colors cursor-pointer"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden bg-bg/95 backdrop-blur-xl border-b border-border"
          >
            <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col gap-1">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-base text-fg-muted hover:text-fg rounded-md hover:bg-surface-alt/50 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    <AAAIAnnouncement open={details === "aaai"} onClose={closeDetails} />
    <NeurIPSAnnouncement open={details === "neurips"} onClose={closeDetails} />
    </div>
  );
}
