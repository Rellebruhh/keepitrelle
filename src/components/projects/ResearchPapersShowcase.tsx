"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;
const VIEWPORT = { once: true, amount: "some" as const };

interface ResearchPapersShowcaseProps {
  papers: ProjectItem[];
}

export function ResearchPapersShowcase({
  papers,
}: ResearchPapersShowcaseProps) {
  if (papers.length === 0) return null;

  return (
    <section
      aria-labelledby="research-papers-heading"
      className="space-y-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
            Research Papers · Native PDF Viewer
          </p>
          <h2
            id="research-papers-heading"
            className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-bone sm:text-[2.1rem]"
          >
            Read directly in the{" "}
            <span className="italic text-ember">archive.</span>
          </h2>
        </div>
        <p className="font-mono text-xs tabular-nums text-muted-text">
          {String(papers.length).padStart(2, "0")} PDF{" "}
          {papers.length === 1 ? "manuscript" : "manuscripts"}
        </p>
      </div>

      <div className="space-y-8">
        {papers.map((paper, idx) => {
          const pdf = paper.pdf;
          if (!pdf) return null;

          const pdfViewerUrl = `${pdf.url}#toolbar=1&navpanes=0&view=FitH`;

          return (
            <motion.article
              key={paper.id}
              id={`paper-${paper.slug}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.05, 0.12),
                ease: EASE_OUT,
              }}
              className="kindled-card scroll-mt-24 overflow-hidden rounded-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Concise description, metadata & links */}
                <div className="flex flex-col justify-between gap-6 border-b border-hairline p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-rune-gold/35 bg-rune-gold/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-rune-gold">
                        Research Paper
                      </span>
                      {paper.status && (
                        <span className="inline-flex items-center rounded-full border border-hairline bg-obsidian/70 px-2.5 py-0.5 font-mono text-[10px] text-ash-text">
                          {paper.status}
                        </span>
                      )}
                      <span className="font-mono text-xs tabular-nums text-muted-text">
                        {paper.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium leading-[1.18] tracking-tight text-bone sm:text-[1.85rem]">
                      {paper.title}
                    </h3>

                    {(pdf.venue || pdf.adviser) && (
                      <div className="space-y-1 font-mono text-[11px] leading-relaxed text-muted-text">
                        {pdf.venue && (
                          <p className="text-rune-gold/90">{pdf.venue}</p>
                        )}
                        {pdf.adviser && <p>Adviser: {pdf.adviser}</p>}
                      </div>
                    )}

                    <p className="text-sm leading-relaxed text-ash-text sm:text-[0.95rem]">
                      {paper.description[0] ?? paper.summary}
                    </p>

                    {paper.highlights.length > 0 && (
                      <ul className="space-y-2 border-t border-hairline pt-4">
                        {paper.highlights.map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-bone/85 sm:text-[0.83rem]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-ember/85"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {paper.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {paper.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-hairline bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-ash-text"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-hairline pt-5">
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-ember px-3.5 py-2 text-xs font-medium text-obsidian transition-colors hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open full PDF</span>
                    </a>

                    <a
                      href={pdf.url}
                      download={pdf.fileName}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-obsidian/70 px-3.5 py-2 text-xs font-medium text-bone transition-colors hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>

                    {paper.links.github && (
                      <a
                        href={paper.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-obsidian/50 px-3 py-2 text-xs text-ash-text transition-colors hover:border-hairline-ember hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}

                    {pdf.doi && (
                      <a
                        href={pdf.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "inline-flex items-center gap-1 font-mono text-[11px] text-rune-gold underline-offset-4 transition-colors hover:text-ember-glow hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember",
                          "ml-auto"
                        )}
                      >
                        <span>DOI</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: Native scrollable PDF viewer */}
                <div className="flex flex-col bg-obsidian/70 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-obsidian px-4 py-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText
                        className="h-3.5 w-3.5 shrink-0 text-rune-gold"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-[11px] text-bone/90">
                        {pdf.fileName}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] tabular-nums text-muted-text">
                      <span>{pdf.pages} pp</span>
                      <span aria-hidden="true">·</span>
                      <span>{pdf.sizeLabel}</span>
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ash-text transition-colors hover:text-ember-glow"
                        aria-label={`Open ${paper.title} PDF in new tab`}
                      >
                        <span className="hidden sm:inline">Pop out</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="relative flex-1 bg-[#1b1f27]">
                    <iframe
                      src={pdfViewerUrl}
                      title={`PDF viewer for ${paper.title}`}
                      loading="lazy"
                      className="block h-[480px] w-full border-0 sm:h-[540px] lg:h-full lg:min-h-[580px]"
                    />
                  </div>

                  <p className="border-t border-hairline bg-obsidian px-4 py-2 font-mono text-[10px] text-muted-text lg:hidden">
                    Scroll inside the viewer, or tap &ldquo;Open full PDF&rdquo;
                    if your mobile browser collapses inline PDFs.
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
