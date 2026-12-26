import { ArrowUpRight, BookOpen } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function ResearchPapersShowcase({
  papers,
  onOpen,
}: {
  papers: ProjectItem[];
  onOpen: (slug: string, target: HTMLElement) => void;
}) {
  return (
    <section aria-labelledby="research-papers-heading">
      <h2 id="research-papers-heading" className="mb-5 font-serif text-4xl">
        Research <em className="text-ember-glow">papers.</em>
      </h2>
      <div className="divide-y divide-hairline rounded-md border border-hairline bg-ash/70">
        {papers.map((paper) => (
          <article
            className="scroll-mt-5"
            id={"paper-" + paper.slug}
            key={paper.id}
          >
            <h3>
              <button
                className="group flex w-full items-center gap-4 px-4 py-5 text-left transition-colors hover:bg-white/5 sm:px-6"
                onClick={(event) => onOpen(paper.slug, event.currentTarget)}
              >
                <BookOpen
                  className="hidden size-5 shrink-0 text-rune-gold sm:block"
                  aria-hidden="true"
                />
                <span className="flex-1">
                  <span className="mb-1 block font-mono text-[11px] text-ash-text">
                    {paper.year} · {paper.pdf?.pages} pages
                  </span>
                  <span className="font-serif text-[1.35rem] leading-tight text-bone transition-colors group-hover:text-ember-glow sm:text-2xl">
                    {paper.title}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-sm text-ember-glow">
                  <span className="hidden sm:inline">Read paper</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </button>
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
