import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  FlaskConical,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { SectionReveal, StaggerItem } from "@/components/home/HomeMotion";
import { CoiledSwordSvg } from "@/components/souls/CoiledSwordSvg";
import { DarksignBackdrop } from "@/components/souls/DarksignBackdrop";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/experience";
import { getMergedProjects } from "@/lib/github-projects";
import { Embers } from "@/components/home/Embers";
import { Personal } from "@/components/home/Personal";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata("/", "Portfolio", siteConfig.tagline);

export const revalidate = 3600;

export default async function HomePage() {
  const { items: projects } = await getMergedProjects();
  const stats = [
    ["Papers", projects.filter((p) => p.pdf).length, "Read in the archive"],
    [
      "In progress",
      projects.filter(
        (p) => p.category === "research" && p.status === "In Progress",
      ).length,
      "Ongoing research",
    ],
    [
      "Repositories",
      new Set(projects.map((p) => p.links.github).filter(Boolean)).size,
      "Public projects on GitHub",
    ],
    ["Interests", siteConfig.disciplines.length, "Fields I’m exploring"],
  ].map(([label, count, detail]) => ({
    label,
    value: String(count).padStart(2, "0"),
    detail,
  }));

  const featuredEducation =
    education.find((entry) => entry.featured) ?? education[0];

  const featuredProject =
    projects.find((item) => item.category === "project" && item.featured) ??
    projects.find((item) => item.category === "project");
  const featuredResearch =
    projects.find((item) => item.category === "research" && item.featured) ??
    projects.find((item) => item.category === "research");
  const featuredWorks = [featuredProject, featuredResearch].filter(
    (item): item is (typeof projects)[number] => Boolean(item),
  );

  return (
    <div className="relative flex flex-col">
      {/* 1. Hero — Above-the-fold executive intro */}
      <section
        aria-label="Introduction"
        className="relative overflow-hidden border-b border-hairline bg-obsidian"
      >
        <DarksignBackdrop />

        <div className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-14 px-6 py-16 sm:px-10 lg:min-h-[min(790px,88svh)] lg:grid-cols-[1fr_30%] lg:py-24">
          <div className="intro-copy">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.22em] text-rune-gold">
              <span className="h-px w-7 bg-rune-gold/70" /> I / Profile
            </div>
            <h1 className="mt-6 font-serif text-bone">
              <span className="block text-3xl font-medium tracking-wide sm:text-4xl">
                {siteConfig.name}
              </span>
              <span className="mt-2 block text-[clamp(2.55rem,11.6vw,5.45rem)] leading-[1.12] tracking-[-.032em] lg:text-[clamp(4rem,5.75vw,5.45rem)]">
                {siteConfig.headlinePrefix}{" "}
                <Embers>{siteConfig.headlineAccent}</Embers>
              </span>
            </h1>
            <p className="mt-7 max-w-[28rem] text-base leading-[1.8] text-pretty text-[#d3cec6] sm:text-[17px]">
              {siteConfig.tagline}
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-[#bcb4ac]">
              <MapPin className="size-4 text-rune-gold" aria-hidden="true" />{" "}
              {siteConfig.location}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/projects" className="action">
                Explore projects <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/experience" className="action secondary">
                Experience
              </Link>
            </div>
          </div>
          <div className="portrait-frame relative mx-auto w-full max-w-[21rem] lg:mr-0">
            <div className="relative">
              {/* Soft ambient rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle_at_55%_25%,rgba(217,119,66,0.14),transparent_65%)]"
              />

              {/* Rune corner ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l border-t border-rune-gold/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r border-t border-rune-gold/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-rune-gold/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-rune-gold/60"
              />

              <figure className="relative rounded-sm border border-hairline bg-ash/85 p-2.5 shadow-[0_32px_90px_-28px_rgba(0,0,0,0.88)] backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-sm">
                  <PortfolioImage
                    src={siteConfig.portrait.src}
                    alt={siteConfig.portrait.alt}
                    aspect="3/4"
                    priority
                    unoptimized
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 368px, 392px"
                    label="Portrait"
                    className="rounded-none border-0"
                    imgClassName="object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-1.5 pb-1 pt-3 text-xs">
                  <span className="font-serif italic text-bone/85">
                    {siteConfig.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash-text">
                    {siteConfig.shortBrand} / 01
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. At-a-Glance Summary & Disciplines */}
      <section
        id="summary"
        className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <SectionReveal>
          <SectionHeading
            eyebrow="II / FOCUS"
            title="What I’m"
            accent="exploring."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <SectionReveal delay={0.05} className="space-y-5 lg:col-span-7">
            {siteConfig.bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={cn(
                  "leading-[1.78]",
                  index === 0
                    ? "text-base text-bone/90 sm:text-[1.09rem]"
                    : "text-base text-ash-text sm:text-[1.02rem]",
                )}
              >
                {paragraph}
              </p>
            ))}
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-sm text-ember-glow hover:underline"
            >
              Get to know me <ArrowRight size={15} aria-hidden="true" />
            </a>
          </SectionReveal>

          <SectionReveal delay={0.12} className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-hairline bg-hairline">
              {stats.map((stat, index) => {
                const spanFull =
                  stats.length % 2 === 1 && index === stats.length - 1;
                return (
                  <div
                    key={stat.label}
                    className={cn(
                      "flex flex-col justify-between bg-ash p-5 sm:p-6",
                      spanFull && "col-span-2",
                    )}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-rune-gold">
                      {stat.label}
                    </dt>
                    <dd className="mt-3">
                      <span className="block font-serif text-3xl font-normal leading-none tracking-[-0.02em] text-bone tabular-nums sm:text-[2.2rem]">
                        {stat.value}
                      </span>
                      <span className="mt-2 block text-xs leading-relaxed text-ash-text">
                        {stat.detail}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </SectionReveal>
        </div>

        {/* 3-column Disciplines grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.disciplines.map((discipline, index) => (
            <StaggerItem key={discipline.id} index={index} className="h-full">
              <article className="kindled-card flex h-full flex-col rounded-sm p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-ember-glow">
                    {discipline.roman}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rotate-45 border border-rune-gold/60"
                  />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-tight text-bone">
                  {discipline.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ash-text">
                  {discipline.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                  {discipline.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-sm border border-hairline bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-bone/85"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        <RuneDivider glyph="diamond" />
      </div>

      {/* 3. III / Education */}
      {featuredEducation && (
        <section
          id="education"
          aria-labelledby="education-snapshot-heading"
          className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:px-10"
        >
          <SectionReveal>
            <div className="mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-hairline-ember" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
                III / Education
              </span>
            </div>

            <article className="kindled-card overflow-hidden rounded-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-center gap-4 border-b border-hairline bg-obsidian/40 p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <span className="font-mono text-xs uppercase tracking-widest text-rune-gold">
                    Coursework
                  </span>
                  {featuredEducation.coursework?.map((course) => (
                    <span
                      key={course}
                      className="border-b border-hairline pb-3 font-serif text-2xl text-bone"
                    >
                      {course}
                    </span>
                  ))}
                </div>

                <div className="@container min-w-0 flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-rune-gold">
                        <GraduationCap
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>{featuredEducation.period}</span>
                      </span>
                      {featuredEducation.honors && (
                        <span className="rounded-sm border border-rune-gold/30 bg-rune-gold/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-rune-gold">
                          {featuredEducation.honors}
                        </span>
                      )}
                    </div>

                    <h2
                      id="education-snapshot-heading"
                      className="mt-4 font-serif text-[min(2.15rem,7.4cqw)] font-medium leading-tight tracking-tight text-bone"
                    >
                      {featuredEducation.degree}
                      {featuredEducation.field ? (
                        <span className="block text-xl font-normal italic text-ember-glow sm:text-2xl">
                          {featuredEducation.field}
                        </span>
                      ) : null}
                    </h2>

                    <p className="mt-2.5 text-sm font-medium text-bone/90">
                      {featuredEducation.institution}
                      <span className="font-normal text-ash-text">
                        {" "}
                        · {featuredEducation.location}
                      </span>
                    </p>

                    <p className="mt-4 text-sm leading-[1.7] text-ash-text sm:text-[0.95rem]">
                      {featuredEducation.summary}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-hairline pt-5">
                    <Link
                      href="/experience#education"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-bone transition-colors duration-300 hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
                    >
                      <span>See my education and experience</span>
                      <ArrowRight
                        className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </SectionReveal>
        </section>
      )}

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        <RuneDivider glyph="ember" />
      </div>

      {/* 4. Selected Highlights — strictly 2 pinned teasers */}
      <section
        id="featured"
        className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <SectionReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="IV / SELECTED WORK"
              title="Featured"
              accent="work."
            />
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-hairline pb-1 text-sm text-bone/90 transition-colors duration-300 hover:border-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span>View full archive</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {featuredWorks.map((item, index) => {
            const isResearch = item.category === "research";
            return (
              <StaggerItem key={item.id} index={index} className="h-full">
                <Link
                  href={`/projects?item=${encodeURIComponent(item.slug)}`}
                  className="kindled-card group flex h-full flex-col overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                >
                  <div className="overflow-hidden border-b border-hairline bg-obsidian/45 p-2.5">
                    <PortfolioImage
                      repository={Boolean(item.links.github)}
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      aspect="16/10"
                      sizes="(max-width: 768px) 100vw, 560px"
                      label={isResearch ? "Research" : "Project"}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]",
                          isResearch
                            ? "border-rune-gold/30 bg-rune-gold/10 text-rune-gold"
                            : "border-hairline-ember bg-ember/10 text-ember-glow",
                        )}
                      >
                        {isResearch ? (
                          <FlaskConical
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        ) : (
                          <Code2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{isResearch ? "Research" : "Project"}</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-ash-text">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium leading-[1.18] text-bone transition-colors duration-300 group-hover:text-ember-glow sm:text-[1.75rem]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ash-text">
                      {item.summary}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.slice(0, 3).map((tag) => (
                        <li
                          key={tag}
                          className="rounded-sm border border-hairline bg-obsidian/65 px-2.5 py-1 font-mono text-[11px] text-bone/80"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between border-t border-hairline pt-4 text-sm text-bone/90 transition-colors duration-300 group-hover:text-ember-glow">
                        <span>
                          {isResearch ? "Read paper" : "View project"}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </div>
      </section>

      <Personal />
      <section
        aria-labelledby="closing-cta-heading"
        className="relative overflow-hidden border-t border-hairline bg-ash/45"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,119,66,0.09),transparent_62%)]"
        />

        <div className="relative z-10 mx-auto max-w-2xl px-6 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
          <SectionReveal>
            <div className="mx-auto flex w-fit items-center justify-center">
              <CoiledSwordSvg size={82} ignited />
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-rune-gold">
              VI / Contact
            </p>

            <h2
              id="closing-cta-heading"
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-bone sm:text-5xl"
            >
              Let’s work{" "}
              <em className="font-normal italic text-ember">together.</em>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.75] text-ash-text sm:text-base">
              Have a project in mind or a research question you’d like to
              explore? I’d love to hear about it.
            </p>

            <div className="mt-9 flex justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-ember px-6 py-3 text-sm font-medium text-obsidian shadow-[0_12px_30px_-14px_rgba(217,119,66,0.65)] transition-all duration-300 hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-glow focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <span>Get in touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
