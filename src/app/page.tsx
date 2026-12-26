import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FlaskConical,
  GraduationCap,
  MapPin,
} from "lucide-react";

import {
  EmberUnderline,
  HeroReveal,
  LineRise,
  SectionReveal,
  StaggerItem,
} from "@/components/home/HomeMotion";
import { CoiledSwordSvg } from "@/components/souls/CoiledSwordSvg";
import { DarksignBackdrop } from "@/components/souls/DarksignBackdrop";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Portfolio`,
  },
  description: siteConfig.tagline,
};

export default function HomePage() {
  const featuredEducation =
    education.find((entry) => entry.featured) ?? education[0];
  const latestExperience = experiences[0];

  const featuredProject =
    projects.find((item) => item.category === "project" && item.featured) ??
    projects.find((item) => item.category === "project");
  const featuredResearch =
    projects.find((item) => item.category === "research" && item.featured) ??
    projects.find((item) => item.category === "research");
  const featuredWorks = [featuredProject, featuredResearch].filter(
    (item): item is (typeof projects)[number] => Boolean(item)
  );

  return (
    <div className="relative flex flex-col">
      {/* 1. Hero — Above-the-fold executive intro */}
      <section
        aria-label="Introduction"
        className="relative overflow-hidden border-b border-hairline bg-obsidian"
      >
        <DarksignBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Identity, headline, CTAs */}
            <div className="lg:col-span-7">
              <HeroReveal fade={false} delay={0}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
                  <span className="text-rune-gold">I / Profile</span>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-hairline-ember"
                  />
                  <span className="text-ash-text">{siteConfig.role}</span>
                </div>

                <h1 className="mt-5 font-serif text-bone">
                  <LineRise delay={0.04} className="pb-1">
                    <span className="block text-[clamp(1.65rem,2.6vw,2.15rem)] font-medium leading-tight tracking-[0.015em] text-bone/95">
                      {siteConfig.name}
                    </span>
                  </LineRise>
                  <LineRise delay={0.14} className="mt-1 pb-3">
                    <span className="block text-[clamp(3.15rem,6.8vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.025em] text-bone">
                      {siteConfig.headlinePrefix}{" "}
                      <EmberUnderline delay={0.48}>
                        <em className="font-normal italic text-ember">
                          {siteConfig.headlineAccent}
                        </em>
                      </EmberUnderline>
                    </span>
                  </LineRise>
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.1}>
                <p className="mt-6 max-w-xl text-base leading-[1.7] text-ash-text sm:text-[1.0625rem]">
                  {siteConfig.tagline}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ash-text">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-3.5 w-3.5 text-rune-gold"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.location}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-1 w-1 rounded-full bg-hairline-ember sm:inline-block"
                  />
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        siteConfig.availability.active
                          ? "bg-ember shadow-[0_0_8px_rgba(232,141,90,0.85)]"
                          : "bg-ash-text/60"
                      )}
                    />
                    <span className="text-bone/85">
                      {siteConfig.availability.label}
                    </span>
                  </span>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-2.5 rounded-sm bg-ember px-5 py-3 text-sm font-medium text-obsidian shadow-[0_12px_30px_-14px_rgba(217,119,66,0.6)] transition-all duration-300 hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-glow focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                  >
                    <span>Explore Projects &amp; Research</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-ash/75 px-5 py-3 text-sm font-medium text-bone backdrop-blur-sm transition-colors duration-300 hover:border-hairline-ember hover:bg-slate-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                  >
                    <span>View Experience</span>
                  </Link>
                </div>

                {latestExperience && (
                  <div className="mt-9 border-t border-hairline pt-4">
                    <Link
                      href="/experience#career"
                      className="group inline-flex max-w-full flex-col gap-1 text-xs text-ash-text transition-colors duration-300 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase
                          className="h-3.5 w-3.5 shrink-0 text-rune-gold"
                          aria-hidden="true"
                        />
                        <span className="font-mono uppercase tracking-[0.14em] text-rune-gold/90">
                          Latest
                        </span>
                      </span>
                      <span className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                        <span className="text-bone/90">
                          {latestExperience.role}
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden text-ash-text/60 sm:inline"
                        >
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-bone/90">
                          <span>{latestExperience.organization}</span>
                          <ArrowRight
                            className="h-3 w-3 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </Link>
                  </div>
                )}
              </HeroReveal>
            </div>

            {/* Right column: Framed vertical portrait slot */}
            <HeroReveal
              delay={0.14}
              className="mx-auto w-full max-w-[21rem] sm:max-w-[23rem] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[24.5rem]"
            >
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

                <figure className="ember-float relative rounded-sm border border-hairline bg-ash/85 p-2.5 shadow-[0_32px_90px_-28px_rgba(0,0,0,0.88)] backdrop-blur-sm">
                  <div className="relative overflow-hidden rounded-sm ring-1 ring-inset ring-hairline">
                    <PortfolioImage
                      src={siteConfig.portrait.src}
                      alt={siteConfig.portrait.alt}
                      placeholderHint={siteConfig.portrait.placeholderHint}
                      aspect="square"
                      priority
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 368px, 392px"
                      label="Portrait"
                      className="rounded-none border-0"
                      imgClassName="object-top brightness-[0.94] contrast-[1.03] saturate-[0.93]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(11,14,20,0.42)]"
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
            </HeroReveal>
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
            title="Interests &"
            accent="fields."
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
                    : "text-base text-ash-text sm:text-[1.02rem]"
                )}
              >
                {paragraph}
              </p>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.12} className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-hairline bg-hairline">
              {siteConfig.quickStats.map((stat, index) => {
                const spanFull =
                  siteConfig.quickStats.length % 2 === 1 &&
                  index === siteConfig.quickStats.length - 1;
                return (
                  <div
                    key={stat.label}
                    className={cn(
                      "flex flex-col justify-between bg-ash p-5 sm:p-6",
                      spanFull && "col-span-2"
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

      {/* 3. Education Snapshot */}
      {featuredEducation && (
        <section
          id="education"
          aria-labelledby="education-snapshot-heading"
          className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:px-10"
        >
          <SectionReveal>
            <div className="mb-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-hairline-ember"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
                Education Snapshot
              </span>
            </div>

            <article className="kindled-card overflow-hidden rounded-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center border-b border-hairline bg-obsidian/35 p-3 sm:p-4 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-5">
                  <PortfolioImage
                    src={featuredEducation.media.src}
                    alt={featuredEducation.media.alt}
                    placeholderHint={featuredEducation.media.placeholderHint}
                    aspect="16/10"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    label="Campus"
                    className="w-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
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
                      className="mt-4 font-serif text-3xl font-medium leading-[1.12] text-bone sm:text-[2.15rem]"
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
                      <span>Full academic &amp; career chronicle</span>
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
              eyebrow="III / SELECTED WORK"
              title="Featured"
              accent="works."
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
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      placeholderHint={item.coverImage.placeholderHint}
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
                            : "border-hairline-ember bg-ember/10 text-ember-glow"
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

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ash-text">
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
                        <span>Inspect case study</span>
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

      {/* 5. Closing Summon CTA */}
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
              IV / Correspondence
            </p>

            <h2
              id="closing-cta-heading"
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-bone sm:text-5xl"
            >
              Open for collaboration &amp;{" "}
              <em className="font-normal italic text-ember">conversations.</em>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.75] text-ash-text sm:text-base">
              Whether you are hiring, exploring a research partnership, or
              simply want to exchange notes on engineering and applied systems,
              I would be glad to hear from you.
            </p>

            <div className="mt-9 flex justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-ember px-6 py-3 text-sm font-medium text-obsidian shadow-[0_12px_30px_-14px_rgba(217,119,66,0.65)] transition-all duration-300 hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-glow focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <span>Go to Contact</span>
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
