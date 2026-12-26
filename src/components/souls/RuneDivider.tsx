import { cn } from "@/lib/utils";

export interface RuneDividerProps {
  className?: string;
  glyph?: "diamond" | "ember" | "sword";
}

export function RuneDivider({
  className,
  glyph = "diamond",
}: RuneDividerProps) {
  const leftLineTone =
    glyph === "ember" ? "to-hairline-ember" : "to-hairline";
  const rightLineTone =
    glyph === "ember" ? "to-hairline-ember" : "to-hairline";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex w-full items-center justify-center gap-4 py-2",
        className
      )}
    >
      <div
        className={cn(
          "h-px flex-1 bg-gradient-to-r from-transparent",
          leftLineTone
        )}
      />

      {glyph === "diamond" && (
        <svg viewBox="0 0 18 18" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M9 1.5L15.5 9L9 16.5L2.5 9Z"
            stroke="rgba(198,164,108,0.45)"
            strokeWidth="0.9"
          />
          <circle cx="9" cy="9" r="1.4" fill="rgba(217,119,66,0.7)" />
        </svg>
      )}

      {glyph === "ember" && (
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none">
          <circle
            cx="10"
            cy="10"
            r="6.5"
            stroke="rgba(217,119,66,0.3)"
            strokeWidth="0.8"
          />
          <path
            d="M10 4.5C11.8 7 13 8.6 13 10.7C13 12.6 11.7 14 10 14C8.3 14 7 12.6 7 10.7C7 8.6 8.2 7 10 4.5Z"
            fill="rgba(217,119,66,0.72)"
          />
        </svg>
      )}

      {glyph === "sword" && (
        <svg viewBox="0 0 20 24" className="h-5 w-4 shrink-0" fill="none">
          <line
            x1="10"
            y1="2.5"
            x2="10"
            y2="21.5"
            stroke="rgba(239,234,226,0.38)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M5.5 8.5C7 9.4 8.5 9.8 10 9.8C11.5 9.8 13 9.4 14.5 8.5"
            stroke="rgba(198,164,108,0.65)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="10" cy="3.5" r="1.3" fill="rgba(217,119,66,0.8)" />
        </svg>
      )}

      <div
        className={cn(
          "h-px flex-1 bg-gradient-to-l from-transparent",
          rightLineTone
        )}
      />
    </div>
  );
}
