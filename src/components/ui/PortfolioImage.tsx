"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type PortfolioImageAspect = "16/10" | "4/5" | "3/4" | "16/9" | "square";

export interface PortfolioImageProps {
  src: string | null;
  alt: string;
  placeholderHint: string;
  aspect?: PortfolioImageAspect;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  unoptimized?: boolean;
  sizes?: string;
  label?: string;
}

const ASPECT_CLASSES: Record<PortfolioImageAspect, string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "16/9": "aspect-video",
  square: "aspect-square",
};

const ASPECT_LABELS: Record<PortfolioImageAspect, string> = {
  "16/10": "16:10",
  "4/5": "4:5",
  "3/4": "3:4",
  "16/9": "16:9",
  square: "1:1",
};

export function PortfolioImage({
  src,
  alt,
  placeholderHint,
  aspect = "16/10",
  className,
  imgClassName,
  priority = false,
  unoptimized = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  label,
}: PortfolioImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const normalizedSrc = src?.trim() ? src.trim() : null;
  const showImage = Boolean(normalizedSrc && failedSrc !== normalizedSrc);
  const isLoaded = Boolean(normalizedSrc && loadedSrc === normalizedSrc);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-sm border border-hairline bg-ash",
        ASPECT_CLASSES[aspect],
        className
      )}
    >
      {showImage && normalizedSrc ? (
        <>
          {!isLoaded && !priority && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(217,119,66,0.06),transparent_62%)]"
            />
          )}
          <Image
            src={normalizedSrc}
            alt={alt}
            fill
            priority={priority}
            unoptimized={unoptimized}
            sizes={sizes}
            onLoad={() => setLoadedSrc(normalizedSrc)}
            onError={() => setFailedSrc(normalizedSrc)}
            className={cn(
              "object-cover transition-opacity duration-500 ease-out",
              priority || isLoaded ? "opacity-100" : "opacity-0",
              imgClassName
            )}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-hairline"
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={`${alt} — placeholder image slot`}
          className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(217,119,66,0.075),rgba(18,22,32,0.92)_52%,rgba(11,14,20,0.98)_100%)] p-5 text-center"
        >
          {/* Subtle atmospheric grid vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(239,234,226,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,234,226,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage:
                "radial-gradient(circle at 50% 50%, black 18%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 50%, black 18%, transparent 78%)",
            }}
          />

          {/* Hairline corner ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-rune-gold/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-rune-gold/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-rune-gold/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-rune-gold/40"
          />

          {/* Top metadata row */}
          <div className="pointer-events-none absolute inset-x-5 top-4 flex items-center justify-between gap-2">
            {label ? (
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-rune-gold/80">
                {label}
              </span>
            ) : (
              <span />
            )}
            <span className="shrink-0 rounded-full border border-hairline bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted-text">
              {ASPECT_LABELS[aspect]}
            </span>
          </div>

          {/* Faint geometric emblem */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="relative mb-3 h-9 w-9 text-bone/20"
            fill="none"
          >
            <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="0.8" />
            <circle
              cx="24"
              cy="24"
              r="11.5"
              stroke="rgba(198,164,108,0.38)"
              strokeWidth="0.7"
              strokeDasharray="2 3"
            />
            <path
              d="M24 14L30.5 24L24 34L17.5 24Z"
              stroke="rgba(217,119,66,0.55)"
              strokeWidth="0.9"
            />
            <circle cx="24" cy="24" r="1.6" fill="rgba(217,119,66,0.75)" />
          </svg>

          <p className="relative max-w-full break-all rounded-sm border border-hairline bg-obsidian/70 px-2.5 py-1 font-mono text-[10.5px] leading-snug tracking-wide text-ash-text">
            {placeholderHint}
          </p>
        </div>
      )}
    </div>
  );
}
