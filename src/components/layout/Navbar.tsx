"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer when pathname changes
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMobileOpen(false);
    desktop.addEventListener("change", close);
    const trigger = toggle.current;
    const links = drawer.current?.querySelectorAll<HTMLElement>("a,button");
    const first = links?.[0];
    const last = links?.[links.length - 1];
    first?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab" && first && last) {
        if (
          !drawer.current?.contains(document.activeElement) ||
          document.activeElement === (event.shiftKey ? first : last)
        ) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      desktop.removeEventListener("change", close);
      document.body.style.overflow = prevOverflow;
      trigger?.focus({ preventScroll: true });
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full border-b border-hairline bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto grid h-full max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Brand */}
          <div className="flex items-center">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 text-bone transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 18 18"
                className="h-4 w-4 shrink-0 text-ember transition-transform duration-300 group-hover:scale-105"
                fill="none"
              >
                <path
                  d="M9 1.5L15.5 9L9 16.5L2.5 9Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="9" cy="9" r="1.8" fill="currentColor" />
              </svg>
              <span className="truncate font-serif text-lg font-medium tracking-[0.02em]">
                {siteConfig.name}
              </span>
            </Link>
          </div>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center justify-center gap-1 lg:flex"
          >
            {siteConfig.navItems.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap px-3.5 py-2 font-sans text-[13px] tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember",
                    active ? "text-bone" : "text-ash-text hover:text-bone",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="active-nav-ember"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-3 bottom-0 h-[1.5px] rounded-full bg-gradient-to-r from-ember-dim via-ember to-ember-glow"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action / Availability */}
          <div className="hidden items-center justify-end lg:flex">
            {siteConfig.resumeUrl ? (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-ash/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone transition-colors hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ash/60 px-3 py-2 font-mono text-[10.5px] tracking-[0.06em] text-ash-text"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    siteConfig.availability.active
                      ? "bg-ember shadow-[0_0_8px_rgba(217,119,66,0.75)]"
                      : "bg-muted-text",
                  )}
                />
                <span className="max-w-[14rem] truncate">
                  {siteConfig.availability.label}
                </span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div
            className="flex justify-end lg:hidden"
            style={{ visibility: mobileOpen ? "hidden" : "visible" }}
          >
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              ref={toggle}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-ash/70 text-bone transition-colors hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (outside <header> so backdrop-filter does not clip fixed positioning) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-[35] bg-obsidian/80 backdrop-blur-xs lg:hidden"
            />

            <motion.div
              key="mobile-drawer"
              ref={drawer}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="fixed inset-x-0 top-0 max-h-dvh overflow-auto z-[45] border-b border-hairline bg-obsidian px-5 pt-2.5 pb-5 shadow-[0_18px_48px_rgba(0,0,0,0.6)] lg:hidden"
            >
              <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2.5">
                <span className="font-serif text-lg">{siteConfig.name}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex size-11 items-center justify-center rounded-sm border border-hairline text-bone"
                >
                  <X aria-hidden="true" size={16} />
                </button>
              </div>
              <nav aria-label="Mobile primary" className="flex flex-col gap-1">
                {siteConfig.navItems.map((item) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-sm border px-3.5 py-3 text-sm transition-colors",
                        active
                          ? "border-hairline-ember bg-ash text-bone"
                          : "border-transparent text-ash-text hover:bg-ash/60 hover:text-bone",
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(217,119,66,0.7)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-hairline pt-4">
                {siteConfig.resumeUrl ? (
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-hairline-ember bg-ash px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:text-ember-glow"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center gap-2.5 px-1 font-mono text-[11px] text-ash-text">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        siteConfig.availability.active
                          ? "bg-ember shadow-[0_0_8px_rgba(217,119,66,0.75)]"
                          : "bg-muted-text",
                      )}
                    />
                    <span>{siteConfig.availability.label}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
