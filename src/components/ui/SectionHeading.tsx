import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

const HEADING_SIZES: Record<NonNullable<SectionHeadingProps["as"]>, string> = {
  h1: "text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06]",
  h2: "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]",
  h3: "text-2xl sm:text-3xl leading-[1.15]",
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const Tag = as;
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "space-y-3.5",
        isCentered ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold",
            isCentered && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-ember/80 to-rune-gold/40"
          />
          <span>{eyebrow}</span>
          {isCentered && (
            <span
              aria-hidden="true"
              className="h-px w-6 bg-gradient-to-l from-ember/80 to-rune-gold/40"
            />
          )}
        </p>
      )}

      <Tag
        className={cn(
          "font-serif font-normal tracking-[-0.02em] text-bone",
          HEADING_SIZES[as]
        )}
      >
        {title}
        {accent && (
          <>
            {" "}
            <em className="font-normal italic text-ember">{accent}</em>
          </>
        )}
      </Tag>

      {subtitle && (
        <p
          className={cn(
            "text-sm leading-relaxed text-ash-text sm:text-[15px]",
            isCentered ? "mx-auto max-w-xl" : "max-w-2xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
