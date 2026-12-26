import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceChronicle } from "@/components/experience/ExperienceChronicle";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career timeline, research roles, education, recognitions, and technical stack.",
};

const JUMP_LINKS = [
  { numeral: "01", label: "Career Timeline", href: "#career" },
  { numeral: "02", label: "Education", href: "#education" },
  { numeral: "03", label: "Recognition", href: "#recognition" },
  { numeral: "04", label: "Technical Stack", href: "#stack" },
  { numeral: "05", label: "Competitions", href: "#competitions" },
] as const;

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 sm:px-8 sm:pt-16 lg:pb-32 lg:pt-20">
      <header className="border-b border-hairline pb-10 sm:pb-12">
        <SectionHeading
          eyebrow="I / CHRONICLE"
          title="Experience &"
          accent="education."
          subtitle="A chronological record of engineering roles, academic foundations, honors, and the tools I build with."
          as="h1"
        />

        <nav
          aria-label="Chronicle sections"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {JUMP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-ash/70 px-3.5 py-1.5 text-xs text-ash-text transition-colors duration-200 hover:border-hairline-ember hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span className="font-mono text-[10px] tracking-wider text-muted-text transition-colors duration-200 group-hover:text-ember">
                {link.numeral}
              </span>
              <span className="font-medium tracking-wide">{link.label}</span>
            </a>
          ))}
        </nav>
      </header>

      <ExperienceChronicle />
    </div>
  );
}
