"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, ExternalLink, FileText, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { Trailer, LaunchRenshu } from "./RenshuSpotlight";

const PdfReader = dynamic(
  () => import("./PdfReader").then((module) => module.PdfReader),
  {
    loading: () => (
      <p role="status" className="p-5">
        Opening paper…
      </p>
    ),
  },
);

interface ProjectDetailDrawerProps {
  item: ProjectItem | null;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function ProjectDetailDrawer({
  item,
  onClose,
  returnFocusRef,
}: ProjectDetailDrawerProps) {
  const titleId = useId();
  const summaryId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const isOpen = item !== null;

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const trigger = returnFocusRef?.current;
        if (trigger && trigger.isConnected) {
          requestAnimationFrame(() => {
            trigger.focus({ preventScroll: true });
          });
        } else {
          document.getElementById("archive")?.focus({ preventScroll: true });
        }
      }
      return;
    }

    wasOpenRef.current = true;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.getClientRects().length > 0);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !panelRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !panelRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen, onClose, returnFocusRef]);

  const itemSlug = item?.slug ?? null;

  useEffect(() => {
    if (itemSlug && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [itemSlug]);

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  const isResearch = item?.category === "research";
  const hasLinks = Boolean(
    item &&
    !item.trailer &&
    (item.links.github || item.links.demo || item.links.paper),
  );

  return (
    <AnimatePresence>
      {item && (
        <div
          key="project-detail-drawer-root"
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={summaryId}
        >
          {/* Fog-like translucent backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={handleBackdropClick}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over drawer surface */}
          <motion.div
            ref={panelRef}
            initial={{ x: "100%", opacity: 0.96 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative z-10 flex h-full w-full flex-col",
              item.pdf ? "sm:max-w-3xl" : "sm:max-w-2xl",
              "border-l border-hairline bg-obsidian shadow-2xl shadow-black/70",
            )}
          >
            {/* Faint top ember edge accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/55 to-transparent"
            />

            {/* Sticky drawer bar */}
            <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-4 border-b border-hairline bg-obsidian/92 px-6 py-4 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rotate-45",
                    isResearch ? "bg-rune-gold" : "bg-ember",
                  )}
                />
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-ash-text">
                  {item.pdf
                    ? "Research paper"
                    : isResearch
                      ? "Research"
                      : "Project details"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-text sm:inline">
                  Esc
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close entry details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-ash text-ash-text transition-colors duration-200 hover:border-hairline-ember hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable editorial body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 md:px-10 md:py-10"
            >
              <div className="space-y-8">
                {/* Header metadata & title */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]",
                        isResearch
                          ? "border-rune-gold/30 bg-rune-gold/10 text-rune-gold"
                          : "border-hairline-ember bg-ember/10 text-ember-glow",
                      )}
                    >
                      {isResearch ? "Research" : "Project"}
                    </span>
                    {item.status && (
                      <span className="inline-flex items-center rounded-full border border-hairline bg-ash px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ash-text">
                        {item.status}
                      </span>
                    )}
                    <span className="font-mono text-xs tabular-nums text-muted-text">
                      {item.year}
                    </span>
                  </div>

                  <h2
                    id={titleId}
                    className="font-serif text-3xl font-medium leading-[1.12] tracking-tight text-bone md:text-4xl"
                  >
                    {item.title}
                  </h2>

                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-rune-gold/90">
                    {item.role}
                  </p>

                  <p
                    id={summaryId}
                    className="text-base leading-relaxed text-bone/85"
                  >
                    {item.summary}
                  </p>
                </div>

                {/* Custom obsidian PDF reader (when paper PDF is bundled) or 16:10 cover image */}
                {item.pdf ? (
                  <div className="overflow-hidden rounded-xl border border-hairline bg-obsidian">
                    <PdfReader
                      url={item.pdf.url}
                      fileName={item.pdf.fileName}
                      title={item.title}
                      pageCountHint={item.pdf.pages}
                      sizeLabel={item.pdf.sizeLabel}
                      viewportClassName="h-[480px] max-h-[480px] sm:h-[560px] sm:max-h-[560px]"
                    />
                  </div>
                ) : item.trailer ? (
                  <>
                    <Trailer item={item} />
                    {item.links.demo && <LaunchRenshu url={item.links.demo} />}
                  </>
                ) : (
                  (item.coverImage.src || item.links.github) && (
                    <figure className="overflow-hidden rounded-xl border border-hairline bg-ash">
                      <PortfolioImage
                        repository={Boolean(item.links.github)}
                        src={item.coverImage.src}
                        alt={item.coverImage.alt}
                        aspect="16/10"
                        sizes="(min-width: 640px) 600px, 100vw"
                        label={isResearch ? "Research Figure" : "Project Cover"}
                        className="rounded-none border-0"
                      />
                      {item.coverImage.caption && (
                        <figcaption className="border-t border-hairline px-4 py-2.5 text-xs leading-relaxed text-muted-text">
                          {item.coverImage.caption}
                        </figcaption>
                      )}
                    </figure>
                  )
                )}

                {/* Overview / Abstract */}
                {item.description.length > 0 && (
                  <section className="space-y-3.5">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-rune-gold">
                      Overview
                    </h3>
                    <div className="space-y-4 text-[15px] leading-relaxed text-ash-text">
                      {item.description.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                )}

                {/* Key Findings / Engineering Highlights */}
                {item.highlights.length > 0 && (
                  <section className="space-y-4">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-rune-gold">
                      {isResearch ? "Key Findings" : "Engineering Highlights"}
                    </h3>
                    <ul className="space-y-3">
                      {item.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3.5 text-[15px] leading-relaxed text-bone/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-ember/85"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Technology / Methodology tags */}
                {item.tags.length > 0 && (
                  <section className="space-y-3.5">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-rune-gold">
                      {isResearch ? "Methodology & Tools" : "Technologies"}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-hairline bg-ash px-3 py-1 font-mono text-[11px] text-ash-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Optional gallery grid */}
                {item.gallery && item.gallery.length > 0 && (
                  <section className="space-y-4">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-rune-gold">
                      {isResearch ? "Figures & Plates" : "Gallery"}
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {item.gallery.map((media, index) => (
                        <figure
                          key={`${media.src}-${index}`}
                          className="overflow-hidden rounded-lg border border-hairline bg-ash"
                        >
                          <PortfolioImage
                            src={media.src}
                            alt={media.alt}
                            aspect="16/10"
                            sizes="(min-width: 640px) 280px, 100vw"
                            label={
                              isResearch
                                ? `Figure ${index + 1}`
                                : `Preview ${index + 1}`
                            }
                            className="rounded-none border-0"
                          />
                          {media.caption && (
                            <figcaption className="border-t border-hairline px-3 py-2 text-xs leading-relaxed text-muted-text">
                              {media.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </section>
                )}

                {/* External links */}
                {hasLinks && (
                  <>
                    <RuneDivider glyph="ember" className="my-2" />
                    <section className="space-y-3">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-rune-gold">
                        External Links
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {item.links.github && (
                          <a
                            href={item.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-ash px-4 py-2.5 text-sm font-medium text-bone transition-colors duration-200 hover:border-hairline-ember hover:bg-slate-surface hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                          >
                            <Code2 className="h-4 w-4" aria-hidden="true" />
                            <span>Source Code</span>
                          </a>
                        )}
                        {item.links.demo && (
                          <a
                            href={item.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-ember/40 bg-ember/15 px-4 py-2.5 text-sm font-medium text-ember-glow transition-colors duration-200 hover:border-ember hover:bg-ember/25 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                          >
                            <ExternalLink
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {item.links.paper && (
                          <a
                            href={item.links.paper}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-rune-gold/35 bg-rune-gold/10 px-4 py-2.5 text-sm font-medium text-rune-gold transition-colors duration-200 hover:border-rune-gold/70 hover:bg-rune-gold/20 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                          >
                            <FileText className="h-4 w-4" aria-hidden="true" />
                            <span>Read Paper</span>
                          </a>
                        )}
                      </div>
                    </section>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
