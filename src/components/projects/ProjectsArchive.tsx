"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Code2,
  ExternalLink,
  FileText,
  RotateCcw,
} from "lucide-react";
import {
  allProjectTags,
  projects,
  type ProjectItem,
  type WorkCategory,
} from "@/data/projects";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { cn } from "@/lib/utils";
import { ProjectDetailDrawer } from "./ProjectDetailDrawer";
import { RenshuSpotlight } from "./RenshuSpotlight";
import { ResearchPapersShowcase } from "./ResearchPapersShowcase";

type CategoryFilter = "all" | WorkCategory;

interface CategoryTab {
  id: CategoryFilter;
  label: string;
  count: number;
}

const MAX_VISIBLE_TAGS = 3;

export function ProjectsArchive() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const rawCategory = searchParams.get("category");
  const activeCategory: CategoryFilter =
    rawCategory === "project" || rawCategory === "research"
      ? rawCategory
      : "all";

  const activeSlug = searchParams.get("item");
  const selectedItem = useMemo<ProjectItem | null>(() => {
    if (!activeSlug) return null;
    return projects.find((entry) => entry.slug === activeSlug) ?? null;
  }, [activeSlug]);

  const updateQueryParams = useCallback(
    (updates: { category?: CategoryFilter; item?: string | null }) => {
      const nextParams = new URLSearchParams(searchParams.toString());

      if (updates.category !== undefined) {
        if (updates.category === "all") {
          nextParams.delete("category");
        } else {
          nextParams.set("category", updates.category);
        }
      }

      if (updates.item !== undefined) {
        if (!updates.item) {
          nextParams.delete("item");
        } else {
          nextParams.set("item", updates.item);
        }
      }

      const query = nextParams.toString();
      const nextUrl = query ? `${pathname}?${query}` : pathname;
      const currentQuery = searchParams.toString();
      const currentUrl = currentQuery ? `${pathname}?${currentQuery}` : pathname;

      if (nextUrl !== currentUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    },
    [pathname, searchParams],
  );

  const tabs = useMemo<CategoryTab[]>(() => {
    const projectCount = projects.filter((p) => p.category === "project").length;
    const researchCount = projects.filter(
      (p) => p.category === "research",
    ).length;

    return [
      { id: "all", label: "All", count: projects.length },
      { id: "project", label: "Projects", count: projectCount },
      { id: "research", label: "Research", count: researchCount },
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => item.tags.includes(tag));

      return matchesCategory && matchesTags;
    });
  }, [activeCategory, selectedTags]);

  const handleCategoryChange = useCallback(
    (nextCategory: CategoryFilter) => {
      updateQueryParams({ category: nextCategory });
    },
    [updateQueryParams],
  );

  const handleTabKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      handleCategoryChange(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    },
    [handleCategoryChange, tabs],
  );

  const handleTagToggle = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedTags([]);
    updateQueryParams({ category: "all" });
  }, [updateQueryParams]);

  const handleOpenItem = useCallback(
    (slug: string, triggerElement: HTMLElement | null) => {
      lastTriggerRef.current = triggerElement;
      updateQueryParams({ item: slug });
    },
    [updateQueryParams],
  );

  const handleCloseDrawer = useCallback(() => {
    updateQueryParams({ item: null });
  }, [updateQueryParams]);

  const hasActiveFilters =
    activeCategory !== "all" || selectedTags.length > 0;

  const spotlightItem = useMemo(
    () =>
      filteredProjects.find((item) => item.spotlight) ?? null,
    [filteredProjects],
  );

  const showSpotlight =
    Boolean(spotlightItem) &&
    (activeCategory === "all" || activeCategory === "project");

  const pdfPapers = useMemo(
    () =>
      activeCategory === "project"
        ? []
        : filteredProjects.filter(
            (item) => item.category === "research" && Boolean(item.pdf),
          ),
    [activeCategory, filteredProjects],
  );

  const gridItems = useMemo(() => {
    const spotlightId = showSpotlight ? spotlightItem?.id : null;
    const pdfIds = new Set(pdfPapers.map((paper) => paper.id));
    return filteredProjects.filter(
      (item) => item.id !== spotlightId && !pdfIds.has(item.id),
    );
  }, [filteredProjects, pdfPapers, showSpotlight, spotlightItem]);

  return (
    <section aria-label="Projects and research archive" className="space-y-8">
      {/* Category tabs + result count */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter archive by category"
          className="inline-flex w-full items-center rounded-lg border border-hairline bg-ash p-1 sm:w-auto"
        >
          {tabs.map((tab, index) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`archive-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="projects-archive-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleCategoryChange(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "relative flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70 sm:flex-initial",
                  isActive
                    ? "text-bone"
                    : "text-ash-text hover:text-bone/90",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md border border-hairline-ember bg-slate-surface shadow-[0_0_20px_-8px_rgba(217,119,66,0.45)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[11px] tabular-nums transition-colors",
                    isActive ? "text-ember-glow" : "text-muted-text",
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p
            aria-live="polite"
            className="font-mono text-xs tabular-nums tracking-[0.04em] text-muted-text"
          >
            Showing{" "}
            <span className="text-bone">{filteredProjects.length}</span> of{" "}
            <span className="text-ash-text">{projects.length}</span>{" "}
            {projects.length === 1 ? "entry" : "entries"}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ember-glow transition-colors hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Tag filter row */}
      <div
        role="group"
        aria-label="Filter archive by tag"
        className="flex flex-wrap items-center gap-2"
      >
        {selectedTags.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedTags([])}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-ember bg-ember/10 px-3 py-1 font-mono text-[11px] text-ember-glow transition-colors duration-200 hover:bg-ember/20 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
          >
            <span>All tags</span>
          </button>
        )}

        {allProjectTags.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleTagToggle(tag)}
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70",
                isSelected
                  ? "border-ember/60 bg-ember/15 text-bone"
                  : "border-hairline bg-ash/70 text-ash-text hover:border-hairline-ember hover:text-bone",
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Card grid, spotlight, PDF readers, or empty state */}
      <div
        id="projects-archive-panel"
        role="tabpanel"
        aria-labelledby={`archive-tab-${activeCategory}`}
        className="space-y-14"
      >
        {filteredProjects.length === 0 ? (
          <motion.div
            key="archive-empty-state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="kindled-card flex flex-col items-center justify-center rounded-xl px-6 py-16 text-center"
          >
            <span
              aria-hidden="true"
              className="mb-5 h-2 w-2 rotate-45 border border-ember/60 bg-ember/20"
            />
            <h2 className="font-serif text-2xl font-medium text-bone">
              No matching entries found
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ash-text">
              No projects or research notes match the current category and
              selected tags. Clear your filters to return to the full archive.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-hairline-ember bg-ember/10 px-4 py-2 text-sm font-medium text-ember-glow transition-colors duration-200 hover:bg-ember/20 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </motion.div>
        ) : (
          <>
            {/* Center Spotlight — Renshu */}
            {showSpotlight && spotlightItem && (
              <RenshuSpotlight item={spotlightItem} />
            )}

            {/* Split Research Papers with Native Scrollable PDF Viewer */}
            {pdfPapers.length > 0 && (
              <ResearchPapersShowcase papers={pdfPapers} />
            )}

            {/* Remaining Open-Source Projects & Ongoing Research Grid */}
            {gridItems.length > 0 && (
              <section
                aria-labelledby="archive-grid-heading"
                className="space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
                      {activeCategory === "research"
                        ? "Ongoing Research"
                        : "Open-Source & Ongoing Work"}
                    </p>
                    <h2
                      id="archive-grid-heading"
                      className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-bone sm:text-[2.1rem]"
                    >
                      {activeCategory === "research" ? (
                        <>
                          Active <span className="italic text-ember">studies.</span>
                        </>
                      ) : (
                        <>
                          Repositories &amp;{" "}
                          <span className="italic text-ember">builds.</span>
                        </>
                      )}
                    </h2>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-muted-text">
                    {String(gridItems.length).padStart(2, "0")}{" "}
                    {gridItems.length === 1 ? "entry" : "entries"}
                  </p>
                </div>

                <motion.div
                  key="archive-grid"
                  layout
                  className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                  <AnimatePresence mode="popLayout">
                    {gridItems.map((item) => {
                      const isResearch = item.category === "research";
                      const visibleTags = item.tags.slice(0, MAX_VISIBLE_TAGS);
                      const hiddenTagCount =
                        item.tags.length - visibleTags.length;

                      return (
                        <motion.article
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.2, 0.8, 0.2, 1],
                          }}
                          className="kindled-card group relative flex flex-col overflow-hidden rounded-xl focus-within:border-hairline-ember"
                        >
                          {/* Stretched accessible button making the whole card inspectable without nesting interactive elements */}
                          <button
                            type="button"
                            data-project-slug={item.slug}
                            aria-label={`Inspect details for ${item.title}`}
                            onClick={(event) =>
                              handleOpenItem(item.slug, event.currentTarget)
                            }
                            className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember/75"
                          />

                          {/* Cover preview */}
                          <div className="pointer-events-none relative overflow-hidden border-b border-hairline">
                            <PortfolioImage
                              src={item.coverImage.src}
                              alt={item.coverImage.alt}
                              placeholderHint={item.coverImage.placeholderHint}
                              aspect="16/10"
                              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                              label={
                                isResearch
                                  ? "Research Figure"
                                  : "Project Preview"
                              }
                              className="rounded-none border-0"
                              imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </div>

                          {/* Card body */}
                          <div className="pointer-events-none flex flex-1 flex-col p-6">
                            {/* Meta row */}
                            <div className="mb-3 flex items-center justify-between gap-2">
                              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                                <span
                                  className={cn(
                                    "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]",
                                    isResearch
                                      ? "border-rune-gold/30 bg-rune-gold/10 text-rune-gold"
                                      : "border-hairline-ember bg-ember/10 text-ember-glow",
                                  )}
                                >
                                  {isResearch ? "Research" : "Project"}
                                </span>
                                {item.status && (
                                  <span className="inline-flex items-center rounded-full border border-hairline bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-muted-text">
                                    {item.status}
                                  </span>
                                )}
                              </div>
                              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-text">
                                {item.year}
                              </span>
                            </div>

                            {/* Title & summary */}
                            <h3 className="font-serif text-[1.45rem] font-medium leading-[1.2] tracking-tight text-bone transition-colors duration-200 group-hover:text-ember-glow">
                              {item.title}
                            </h3>

                            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ash-text">
                              {item.summary}
                            </p>

                            {/* Tags */}
                            {item.tags.length > 0 && (
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {visibleTags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="inline-flex items-center rounded-md border border-hairline bg-obsidian/60 px-2 py-0.5 font-mono text-[10px] text-ash-text"
                                  >
                                    {tag}
                                  </span>
                                ))}
                                {hiddenTagCount > 0 && (
                                  <span className="inline-flex items-center rounded-md border border-hairline bg-obsidian/40 px-2 py-0.5 font-mono text-[10px] tabular-nums text-muted-text">
                                    +{hiddenTagCount}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Footer actions */}
                            <div className="mt-auto pt-5">
                              <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-bone/90 transition-colors group-hover:text-ember-glow">
                                  <span>Inspect details</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </span>

                                {(item.links.github ||
                                  item.links.demo ||
                                  item.links.paper) && (
                                  <div className="pointer-events-auto relative z-10 flex items-center gap-1">
                                    {item.links.github && (
                                      <a
                                        href={item.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Source code for ${item.title}`}
                                        title="Source Code"
                                        onClick={(event) =>
                                          event.stopPropagation()
                                        }
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-muted-text transition-colors hover:border-hairline hover:bg-slate-surface hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                                      >
                                        <Code2
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    )}
                                    {item.links.demo && (
                                      <a
                                        href={item.links.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Live demo for ${item.title}`}
                                        title="Live Demo"
                                        onClick={(event) =>
                                          event.stopPropagation()
                                        }
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-muted-text transition-colors hover:border-hairline hover:bg-slate-surface hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                                      >
                                        <ExternalLink
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    )}
                                    {item.links.paper && (
                                      <a
                                        href={item.links.paper}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Read paper for ${item.title}`}
                                        title="Read Paper"
                                        onClick={(event) =>
                                          event.stopPropagation()
                                        }
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-muted-text transition-colors hover:border-hairline hover:bg-slate-surface hover:text-rune-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
                                      >
                                        <FileText
                                          className="h-3.5 w-3.5"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Slide-over detail drawer */}
      <ProjectDetailDrawer
        item={selectedItem}
        onClose={handleCloseDrawer}
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}
