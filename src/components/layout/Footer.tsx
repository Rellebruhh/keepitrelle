"use client";

import Link from "next/link";
import { ArrowUpRight, Flame, GraduationCap, Mail } from "lucide-react";
import { useBonfirePreloader } from "@/components/souls/BonfirePreloader";
import { siteConfig, type SocialLink } from "@/data/site";

function SocialGlyph({ platform }: { platform: SocialLink["platform"] }) {
  switch (platform) {
    case "github":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="14" x="2" y="5" rx="4" />
          <polygon
            points="10 9 15 12 10 15 10 9"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.8"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "scholar":
      return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
    case "x":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4l11.733 16h4.267l-11.733-16z" />
          <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
        </svg>
      );
    case "email":
    default:
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  const { replay } = useBonfirePreloader();

  return (
    <footer className="mt-auto border-t border-hairline bg-obsidian">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand & note */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-bone transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 18 18"
                className="h-4 w-4 shrink-0 text-ember"
                fill="none"
              >
                <path
                  d="M9 1.5L15.5 9L9 16.5L2.5 9Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="9" cy="9" r="1.8" fill="currentColor" />
              </svg>
              <span className="font-serif text-xl font-medium tracking-[0.02em]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ash-text">
              {siteConfig.footerNote}
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3.5 md:col-span-3">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-rune-gold">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ash-text transition-colors hover:text-bone focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#about"
                  className="text-sm text-ash-text hover:text-bone"
                >
                  Get to know me
                </Link>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="space-y-3.5 md:col-span-4">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-rune-gold">
              Connect
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {siteConfig.socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`${social.label} — ${social.handle}`}
                    title={social.label}
                    className="group inline-flex h-10 w-10 items-center justify-center rounded-sm border border-hairline bg-ash text-ash-text transition-colors hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
                  >
                    <SocialGlyph platform={social.platform} />
                  </a>
                );
              })}
            </div>
            <div className="flex flex-col items-start gap-1.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ash-text transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
              >
                <span>{siteConfig.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {siteConfig.secondaryEmail && (
                <a
                  href={`mailto:${siteConfig.secondaryEmail}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-text transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
                >
                  <span>{siteConfig.secondaryEmail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom colophon row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.06em] text-muted-text">
            &copy; 2026 {siteConfig.name}
          </p>

          <button
            type="button"
            onClick={replay}
            className="group inline-flex items-center gap-2 rounded-sm border border-transparent px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ash-text transition-colors hover:border-hairline-ember hover:bg-ash hover:text-ember-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
          >
            <Flame
              className="h-3.5 w-3.5 text-ember transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>Rekindle intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
