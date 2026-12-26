"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { CoiledSwordSvg } from "@/components/souls/CoiledSwordSvg";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

interface RenshuSpotlightProps {
  item: ProjectItem;
}

export function RenshuSpotlight({ item }: RenshuSpotlightProps) {
  return (
    <motion.section
      aria-labelledby="renshu-spotlight-heading"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      className="kindled-card relative overflow-hidden rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-12"
    >
      {/* Restrained ember aura behind center spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,119,66,0.14),transparent_62%)]"
      />

      {/* Corner rune ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l border-t border-rune-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r border-t border-rune-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-rune-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-rune-gold/50"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <div className="mb-4 flex items-center justify-center">
          <CoiledSwordSvg size={48} ignited />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-hairline-ember bg-ember/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ember-glow">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Center Spotlight · In the Works with Codex</span>
        </span>

        <h2
          id="renshu-spotlight-heading"
          className="mt-4 font-serif text-4xl font-medium tracking-tight text-bone sm:text-5xl"
        >
          {item.title}
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ash-text sm:text-[0.98rem]">
          {item.summary}
        </p>

        <div className="mt-7 w-full max-w-xl overflow-hidden rounded-xl border border-hairline bg-obsidian/70 p-2">
          <PortfolioImage
            src={item.coverImage.src}
            alt={item.coverImage.alt}
            placeholderHint={item.coverImage.placeholderHint}
            aspect="16/10"
            sizes="(min-width: 640px) 576px, 100vw"
            label="Renshu Preview"
            className="rounded-lg border-0"
          />
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-text">
          Reserved slot · Preview &amp; repo arriving with first build
        </p>
      </div>
    </motion.section>
  );
}
