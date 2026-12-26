"use client";

import { motion } from "motion/react";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  GraduationCap,
  Landmark,
  MapPin,
} from "lucide-react";
import {
  education,
  experiences,
  recognitions,
  stackGroups,
  type RecognitionItem,
} from "@/data/experience";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RuneDivider } from "@/components/souls/RuneDivider";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: "some" as const };
const ROMAN = ["I", "II", "III", "IV", "V", "VI"] as const;

const RECOGNITION_META: Record<
  RecognitionItem["kind"],
  {
    badgeClass: string;
    Icon: typeof Award;
  }
> = {
  Honor: {
    badgeClass: "border-rune-gold/30 bg-rune-gold/10 text-rune-gold",
    Icon: Award,
  },
  Certification: {
    badgeClass: "border-hairline bg-slate-surface/80 text-bone/90",
    Icon: BadgeCheck,
  },
  Publication: {
    badgeClass: "border-hairline-ember bg-ember/10 text-ember-glow",
    Icon: BookOpen,
  },
  Grant: {
    badgeClass: "border-rune-gold/25 bg-slate-surface/60 text-rune-gold",
    Icon: Landmark,
  },
};

export function ExperienceChronicle() {
  return (
    <div className="pt-14 sm:pt-16">
      {/* I. Career & Research Timeline */}
      <section id="career" className="scroll-mt-24" aria-labelledby="career-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
              I / TIMELINE
            </p>
            <h2
              id="career-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-bone sm:text-4xl"
            >
              Career &amp; research{" "}
              <span className="italic text-ember">chronicle.</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-text tabular-nums">
            {String(experiences.length).padStart(2, "0")} roles recorded
          </p>
        </div>

        <div className="relative pl-9 sm:pl-12">
          {/* Vertical ash hairline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 border-l border-hairline sm:left-[13px]"
          />

          <div className="space-y-8 sm:space-y-10">
            {experiences.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: EASE_OUT,
                }}
                className="group relative"
              >
                {/* Bonfire Milestone Node */}
                <div
                  aria-hidden="true"
                  className="absolute -left-9 top-6 flex h-6 w-6 items-center justify-center sm:-left-12 sm:top-7 sm:h-7 sm:w-7"
                >
                  <motion.span
                    initial={{ borderColor: "rgba(239, 234, 226, 0.08)" }}
                    whileInView={{ borderColor: "rgba(217, 119, 66, 0.42)" }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
                    className="relative flex h-6 w-6 items-center justify-center rounded-full border border-hairline bg-obsidian transition-shadow duration-300 group-hover:shadow-[0_0_14px_rgba(217,119,66,0.22)] sm:h-7 sm:w-7"
                  >
                    <motion.span
                      initial={{ opacity: 0.25, scale: 0.65 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
                      className="h-2 w-2 rounded-full bg-ember shadow-[0_0_10px_rgba(232,141,90,0.65)] transition-colors duration-300 group-hover:bg-ember-glow"
                    />
                  </motion.span>
                </div>

                {/* Card surface */}
                <div className="kindled-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-medium leading-tight tracking-tight text-bone sm:text-[1.75rem]">
                        {item.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                        <span className="font-medium text-bone/90">
                          {item.organization}
                        </span>
                        <span className="rounded-full border border-hairline bg-slate-surface/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ash-text">
                          {item.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted-text sm:flex-col sm:items-end sm:gap-1 sm:pt-1">
                      <span className="inline-flex items-center gap-1.5 tabular-nums text-ash-text">
                        <Calendar className="h-3.5 w-3.5 text-ember/80" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-muted-text" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "mt-5 grid gap-6",
                      item.media && "lg:grid-cols-12 lg:items-start lg:gap-8"
                    )}
                  >
                    <div className={cn(item.media ? "lg:col-span-7" : "max-w-3xl")}>
                      <p className="text-[0.95rem] leading-relaxed text-ash-text">
                        {item.summary}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2.5" role="list">
                          {item.highlights.map((bullet, bulletIdx) => (
                            <li
                              key={`${item.id}-bullet-${bulletIdx}`}
                              className="flex items-start gap-3 text-sm leading-relaxed text-bone/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-ember/80"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {item.media && (
                      <figure className="lg:col-span-5">
                        <PortfolioImage
                          src={item.media.src}
                          alt={item.media.alt}
                          placeholderHint={item.media.placeholderHint}
                          aspect="16/10"
                          label="Experience Photo"
                          sizes="(min-width: 1024px) 420px, (min-width: 640px) 85vw, 100vw"
                          className="rounded-xl"
                        />
                        {item.media.caption && (
                          <figcaption className="mt-2.5 font-mono text-[11px] leading-relaxed text-muted-text">
                            {item.media.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>

                  {item.stack.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-4">
                      {item.stack.map((tech) => (
                        <span
                          key={`${item.id}-${tech}`}
                          className="rounded-md border border-hairline bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-ash-text"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <RuneDivider glyph="ember" className="my-16 sm:my-24" />

      {/* II. Education Showcase */}
      <section id="education" className="scroll-mt-24">
        <SectionHeading
          eyebrow="II / ACADEMIA"
          title="Education"
          subtitle="Academic training, campus life, thesis work, and core coursework."
        />

        <div className="mt-10 space-y-8">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.06, 0.16),
                ease: EASE_OUT,
              }}
              className="kindled-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-9">
                <figure className="lg:col-span-6">
                  <PortfolioImage
                    src={edu.media.src}
                    alt={edu.media.alt}
                    placeholderHint={edu.media.placeholderHint}
                    aspect="16/10"
                    label="Education Photo"
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="rounded-xl"
                  />
                  {edu.media.caption && (
                    <figcaption className="mt-2.5 font-mono text-[11px] leading-relaxed text-muted-text">
                      {edu.media.caption}
                    </figcaption>
                  )}
                </figure>

                <div className="flex flex-col lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-text">
                      <span className="tabular-nums text-ash-text">{edu.period}</span>
                      <span aria-hidden="true" className="text-muted-text/60">
                        ·
                      </span>
                      <span>{edu.location}</span>
                    </div>

                    {edu.honors && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-rune-gold/30 bg-rune-gold/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-rune-gold">
                        <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {edu.honors}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ember-glow/90">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {edu.institution}
                  </p>

                  <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-bone sm:text-3xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 font-serif text-lg italic text-ash-text">
                    {edu.field}
                  </p>

                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ash-text">
                    {edu.summary}
                  </p>

                  {edu.thesisTitle && (
                    <div className="mt-5 rounded-xl border border-hairline border-l-2 border-l-ember/70 bg-obsidian/70 px-4 py-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                        Thesis / Capstone
                      </p>
                      <p className="mt-1 font-serif text-lg leading-snug text-bone">
                        {edu.thesisTitle}
                      </p>
                    </div>
                  )}

                  {edu.coursework.length > 0 && (
                    <div className="mt-5 border-t border-hairline pt-4">
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-text">
                        Selected Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={`${edu.id}-${course}`}
                            className="rounded-md border border-hairline bg-obsidian/65 px-2.5 py-1 font-mono text-[11px] text-ash-text"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <RuneDivider glyph="diamond" className="my-16 sm:my-24" />

      {/* III. Recognition & Credentials */}
      <section id="recognition" className="scroll-mt-24">
        <SectionHeading
          eyebrow="III / CREDENTIALS"
          title="Recognition &"
          accent="credentials."
          subtitle="Selected honors, certifications, publications, and grants."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {recognitions.map((item, idx) => {
            const { badgeClass, Icon } = RECOGNITION_META[item.kind];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: EASE_OUT,
                }}
                className="kindled-card flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]",
                      badgeClass
                    )}
                  >
                    <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {item.kind}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-text">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-bone">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-wide text-muted-text">
                  {item.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ash-text">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* IV. Technical Stack Matrix */}
      <section
        id="stack"
        className="mt-20 scroll-mt-24 border-t border-hairline pt-16 sm:mt-24 sm:pt-20"
      >
        <SectionHeading
          eyebrow="IV / TOOLING"
          title="Technical"
          accent="stack."
          subtitle="Core languages, frameworks, research utilities, and infrastructure."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {stackGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.05, 0.15),
                ease: EASE_OUT,
              }}
              className="kindled-card rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-ember">
                    {ROMAN[idx] ?? String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-bone sm:text-2xl">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-muted-text">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2" role="list">
                {group.items.map((tool) => (
                  <li
                    key={`${group.id}-${tool}`}
                    className="rounded-md border border-hairline bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-ash-text transition-colors duration-200 hover:border-hairline-ember hover:text-bone"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
