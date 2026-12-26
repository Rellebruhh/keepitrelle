import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getMergedProjects } from "@/lib/github-projects";

export const revalidate = 3600;

export const metadata = pageMetadata(
  "/projects",
  "Projects & Research",
  "Explore Jonrelle Gabrinao’s software projects, embedded prototypes and research papers.",
);

function ProjectsArchiveFallback() {
  return (
    <div aria-busy="true" aria-label="Loading archive" className="space-y-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex h-11 w-full max-w-sm rounded-lg border border-hairline bg-ash p-1" />
        <div className="h-10 w-56 rounded-lg border border-hairline bg-ash" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="kindled-card flex h-[23rem] flex-col overflow-hidden rounded-xl"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-slate-surface/60" />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <div className="flex items-center justify-between">
                <div className="h-5 w-20 animate-pulse rounded-full bg-slate-surface/70" />
                <div className="h-4 w-12 animate-pulse rounded bg-slate-surface/60" />
              </div>
              <div className="h-7 w-4/5 animate-pulse rounded bg-slate-surface/70" />
              <div className="space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-slate-surface/50" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-surface/50" />
              </div>
              <div className="mt-auto border-t border-hairline pt-4">
                <div className="h-4 w-28 animate-pulse rounded bg-slate-surface/60" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ProjectsPage() {
  const { items } = await getMergedProjects();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24">
      <header className="max-w-3xl">
        <SectionHeading
          eyebrow="I / ARCHIVE"
          title="Projects &"
          accent="research."
          subtitle="Try an app, explore the code or read a paper here in the archive."
          as="h1"
        />
      </header>

      <RuneDivider glyph="diamond" className="my-10 md:my-12" />

      <Suspense fallback={<ProjectsArchiveFallback />}>
        <ProjectsArchive items={items} />
      </Suspense>
    </div>
  );
}
