"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  Filter,
  RotateCcw,
  Star,
} from "lucide-react";
import {
  projects as defaultProjects,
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

interface TagOption {
  tag: string;
  count: number;
}

interface ProjectsArchiveProps {
  items?: ProjectItem[];
  liveSynced?: boolean;
  syncedNewCount?: number;
}

const MAX_VISIBLE_TAGS = 3;
const ITEMS_PER_PAGE = 6;

export function ProjectsArchive({
  items = defaultProjects,
  liveSynced = false,
  syncedNewCount = 0,
}: ProjectsArchiveProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const gridSectionRef = useRef<HTMLElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const rawCategory = searchParams.get("category");
  const activeCategory: CategoryFilter =
    rawCategory === "project" || rawCategory === "research"
      ? rawCategory
      : "all";

  const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const requestedPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const activeSlug = searchParams.get("item");
  const selectedItem = useMemo<ProjectItem | null>(() => {
    if (!activeSlug) return null;
    return items.find((entry) => entry.slug === activeSlug) ?? null;
  }, [activeSlug, items]);

  const updateQueryParams = useCallback(
    (updates: {
      category?: CategoryFilter;
      item?: string | null;
      page?: number;
    }) => {
      const nextParams = new URLSearchParams(searchParams.toString());

      if (updates.category !== undefined) {
        if (updates.category === "all") {
          nextParams.delete("category");
        } else {
          nextParams.set("category", updates.category);
        }
      }

      if (updates.page !== undefined) {
        if (updates.page <= 1) {
          nextParams.delete("page");
        } else {
          nextParams.set("page", String(updates.page));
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
    const projectCount = items.filter((p) => p.category === "project").length;
    const researchCount = items.filter((p) => p.category === "research").length;

    return [
      { id: "all", label: "All", count: items.length },
      { id: "project", label: "Projects", count: projectCount },
      { id: "research", label: "Research", count: researchCount },
    ];
  }, [items]);

  // Dynamic tag options with accurate counts scoped to the active category tab
  const categoryScopedItems = useMemo(
    () =>
      items.filter(
        (item) => activeCategory === "all" || item.category === activeCategory,
      ),
    [activeCategory, items],
  );

  const tagOptions = useMemo<TagOption[]>(() => {
    const counts = new Map<string, number>();
    for (const item of categoryScopedItems) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }, [categoryScopedItems]);

  const effectiveSelectedTag = useMemo(() => {
    if (selectedTag === "all") return "all";
    return tagOptions.some((opt) => opt.tag === selectedTag)
      ? selectedTag
      : "all";
  }, [selectedTag, tagOptions]);

  const filteredProjects = useMemo(() => {
    if (effectiveSelectedTag === "all") return categoryScopedItems;
    return categoryScopedItems.filter((item) =>
      item.tags.includes(effectiveSelectedTag),
    );
  }, [categoryScopedItems, effectiveSelectedTag]);

  const spotlightItem = useMemo(
    () => filteredProjects.find((item) => item.spotlight) ?? null,
    [filteredProjects],
  );

  const pdfPapers = useMemo(
    () =>
      activeCategory === "project"
        ? []
        : filteredProjects.filter(
            (item) => item.category === "research" && Boolean(item.pdf),
          ),
    [activeCategory, filteredProjects],
  );

  const allGridItems = useMemo(() => {
    const spotlightId =
      activeCategory === "all" || activeCategory === "project"
        ? spotlightItem?.id ?? null
        : null;
    const pdfIds = new Set(pdfPapers.map((paper) => paper.id));
    return filteredProjects.filter(
      (item) => item.id !== spotlightId && !pdfIds.has(item.id),
    );
  }, [activeCategory, filteredProjects, pdfPapers, spotlightItem]);

  const totalPages = Math.max(1, Math.ceil(allGridItems.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(requestedPage, totalPages);

  const pageStartIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pagedGridItems = allGridItems.slice(
    pageStartIndex,
    pageStartIndex + ITEMS_PER_PAGE,
  );
  const rangeStart = allGridItems.length === 0 ? 0 : pageStartIndex + 1;
  const rangeEnd = pageStartIndex + pagedGridItems.length;

  const showSpotlight =
    currentPage === 1 &&
    Boolean(spotlightItem) &&
    (activeCategory === "all" || activeCategory === "project");

  const showPdfPapers = currentPage === 1 && pdfPapers.length > 0;

  const handleCategoryChange = useCallback(
    (nextCategory: CategoryFilter) => {
      setSelectedTag("all");
      setDropdownOpen(false);
      updateQueryParams({ category: nextCategory, page: 1 });
    },
    [updateQueryParams],
  );

  const handleSelectTag = useCallback(
    (nextTag: string) => {
      setSelectedTag(nextTag);
      setDropdownOpen(false);
      updateQueryParams({ page: 1 });
    },
    [updateQueryParams],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(nextPage, totalPages));
      updateQueryParams({ page: clamped });
      if (gridSectionRef.current) {
        gridSectionRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [totalPages, updateQueryParams],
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

  const handleResetFilters = useCallback(() => {
    setSelectedTag("all");
    setDropdownOpen(false);
    updateQueryParams({ category: "all", page: 1 });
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
    activeCategory !== "all" || effectiveSelectedTag !== "all";

  const activeTagCount =
    effectiveSelectedTag === "all"
      ? categoryScopedItems.length
      : tagOptions.find((opt) => opt.tag === effectiveSelectedTag)?.count ?? 0;

  return (
    <section aria-label="Projects and research archive" className="space-y-8">
      {/* Category tabs + Topic dropdown */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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

        {/* Right controls: compact topic dropdown + live status + reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <div ref={dropdownRef} className="relative w-full sm:w-auto">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              aria-label="Filter by topic"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={cn(
                "flex w-full min-w-[14rem] items-center justify-between gap-3 rounded-lg border px-3.5 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70 sm:w-auto",
                effectiveSelectedTag !== "all" || dropdownOpen
                  ? "border-hairline-ember bg-slate-surface text-bone"
                  : "border-hairline bg-ash text-ash-text hover:border-hairline-ember hover:text-bone",
              )}
            >
              <span className="flex min-w-0 items-center gap-2">
                <Filter
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    effectiveSelectedTag !== "all"
                      ? "text-ember-glow"
                      : "text-muted-text",
                  )}
                  aria-hidden="true"
                />
                <span className="truncate font-medium">
                  {effectiveSelectedTag === "all"
                    ? "All topics"
                    : effectiveSelectedTag}
                </span>
                <span className="shrink-0 rounded bg-obsidian/70 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-muted-text">
                  {activeTagCount}
                </span>
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted-text transition-transform duration-200",
                  dropdownOpen && "rotate-180 text-ember-glow",
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Topics with entry counts"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute left-0 right-0 z-30 mt-2 max-h-72 overflow-y-auto rounded-xl border border-hairline bg-obsidian/98 p-1.5 shadow-2xl shadow-black/75 backdrop-blur-md sm:left-auto sm:min-w-[16rem]"
                >
                  <li role="option" aria-selected={effectiveSelectedTag === "all"}>
                    <button
                      type="button"
                      onClick={() => handleSelectTag("all")}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                        effectiveSelectedTag === "all"
                          ? "bg-slate-surface text-bone"
                          : "text-ash-text hover:bg-ash hover:text-bone",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <Check
                          className={cn(
                            "h-3.5 w-3.5 shrink-0",
                            effectiveSelectedTag === "all"
                              ? "text-ember-glow opacity-100"
                              : "opacity-0",
                          )}
                          aria-hidden="true"
                        />
                        <span>All topics</span>
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted-text">
                        {categoryScopedItems.length}
                      </span>
                    </button>
                  </li>

                  <li
                    aria-hidden="true"
                    className="my-1 border-t border-hairline"
                  />

                  {tagOptions.map(({ tag, count }) => {
                    const isSelected = effectiveSelectedTag === tag;
                    return (
                      <li key={tag} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => handleSelectTag(tag)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                            isSelected
                              ? "bg-slate-surface text-bone"
                              : "text-ash-text hover:bg-ash hover:text-bone",
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Check
                              className={cn(
                                "h-3.5 w-3.5 shrink-0",
                                isSelected
                                  ? "text-ember-glow opacity-100"
                                  : "opacity-0",
                              )}
                              aria-hidden="true"
                            />
                            <span className="truncate">{tag}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-text">
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline-ember/60 bg-ember/10 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ember-glow transition-colors hover:bg-ember/20 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/70"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle summary & GitHub live-sync status line */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4 font-mono text-[11px] text-muted-text">
        <p aria-live="polite" className="tabular-nums tracking-[0.04em]">
          Showing{" "}
          <span className="text-bone">{filteredProjects.length}</span> of{" "}
          <span className="text-ash-text">{items.length}</span>{" "}
          {items.length === 1 ? "entry" : "entries"}
          {effectiveSelectedTag !== "all" && (
            <>
              {" "}
              in <span className="text-ember-glow">{effectiveSelectedTag}</span>
            </>
          )}
        </p>

        {liveSynced && (
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(232,141,90,0.85)]"
            />
            <span>
              GitHub live sync
              {syncedNewCount > 0 ? ` · +${syncedNewCount} new` : ""}
            </span>
          </span>
        )}
      </div>

      {/* Main panel: spotlight, PDF readers, paginated grid, or empty state */}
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
              selected topic. Clear your filters to return to the full archive.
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
            {/* Center Spotlight — Renshu (Page 1 only) */}
            {showSpotlight && spotlightItem && (
              <RenshuSpotlight item={spotlightItem} />
            )}

            {/* Split Research Papers with Native Scrollable PDF Viewer (Page 1 only) */}
            {showPdfPapers && <ResearchPapersShowcase papers={pdfPapers} />}

            {/* Paginated Open-Source Projects & Ongoing Research Grid (6 per page) */}
            {allGridItems.length > 0 && (
              <section
                ref={gridSectionRef}
                aria-labelledby="archive-grid-heading"
                className="scroll-mt-24 space-y-6"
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
                          Active{" "}
                          <span className="italic text-ember">studies.</span>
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
                    {rangeStart}–{rangeEnd} of {allGridItems.length}
                    {totalPages > 1
                      ? ` · Page ${currentPage}/${totalPages}`
                      : ""}
                  </p>
                </div>

                <motion.div
                  key={`archive-grid-page-${currentPage}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                  {pagedGridItems.map((item) => {
                    const isResearch = item.category === "research";
                    const visibleTags = item.tags.slice(0, MAX_VISIBLE_TAGS);
                    const hiddenTagCount =
                      item.tags.length - visibleTags.length;

                    return (
                      <article
                        key={item.id}
                        className="kindled-card group relative flex flex-col overflow-hidden rounded-xl focus-within:border-hairline-ember"
                      >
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
                                : item.source === "github"
                                  ? "GitHub Repo"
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
                            <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-muted-text">
                              {typeof item.stars === "number" &&
                                item.stars > 0 && (
                                  <span className="inline-flex items-center gap-1 text-rune-gold/90">
                                    <Star
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                    {item.stars}
                                  </span>
                                )}
                              <span>{item.year}</span>
                            </div>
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
                      </article>
                    );
                  })}
                </motion.div>

                {/* Pagination bar (6 entries per page) */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Projects pagination"
                    className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6"
                  >
                    <p className="font-mono text-[11px] tabular-nums text-muted-text">
                      Showing {rangeStart}–{rangeEnd} of {allGridItems.length} ·
                      6 per page
                    </p>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={currentPage <= 1}
                        onClick={() => handlePageChange(currentPage - 1)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-hairline bg-ash px-3 font-mono text-[11px] text-ash-text transition-colors hover:border-hairline-ember hover:text-bone disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Prev</span>
                      </button>

                      {Array.from({ length: totalPages }, (_, index) => {
                        const pageNum = index + 1;
                        const isActive = pageNum === currentPage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => handlePageChange(pageNum)}
                            className={cn(
                              "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 font-mono text-xs tabular-nums transition-colors",
                              isActive
                                ? "border-hairline-ember bg-slate-surface text-ember-glow shadow-[0_0_14px_-6px_rgba(217,119,66,0.5)]"
                                : "border-hairline bg-ash text-ash-text hover:border-hairline-ember hover:text-bone",
                            )}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        disabled={currentPage >= totalPages}
                        onClick={() => handlePageChange(currentPage + 1)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-hairline bg-ash px-3 font-mono text-[11px] text-ash-text transition-colors hover:border-hairline-ember hover:text-bone disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </nav>
                )}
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
