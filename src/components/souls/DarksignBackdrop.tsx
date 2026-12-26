import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface DarksignBackdropProps {
  className?: string;
}

interface EmberMoteConfig {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  rise: string;
  warm: boolean;
}

const EMBER_MOTES: EmberMoteConfig[] = [
  { id: 1, left: "12%", bottom: "14%", size: 2, duration: "11s", delay: "-1s", opacity: 0.34, drift: "16px", rise: "190px", warm: false },
  { id: 2, left: "26%", bottom: "8%", size: 2.5, duration: "13s", delay: "-5s", opacity: 0.28, drift: "-14px", rise: "220px", warm: true },
  { id: 3, left: "44%", bottom: "12%", size: 2, duration: "10s", delay: "-2.5s", opacity: 0.38, drift: "12px", rise: "180px", warm: false },
  { id: 4, left: "58%", bottom: "18%", size: 3, duration: "12.5s", delay: "-7s", opacity: 0.42, drift: "-18px", rise: "240px", warm: true },
  { id: 5, left: "66%", bottom: "6%", size: 2, duration: "9.5s", delay: "-4s", opacity: 0.46, drift: "14px", rise: "210px", warm: false },
  { id: 6, left: "73%", bottom: "22%", size: 2.5, duration: "11.5s", delay: "-6s", opacity: 0.36, drift: "-10px", rise: "175px", warm: true },
  { id: 7, left: "81%", bottom: "10%", size: 2, duration: "10.5s", delay: "-0.5s", opacity: 0.44, drift: "18px", rise: "230px", warm: false },
  { id: 8, left: "88%", bottom: "16%", size: 2.5, duration: "14s", delay: "-8s", opacity: 0.3, drift: "-16px", rise: "205px", warm: true },
  { id: 9, left: "35%", bottom: "20%", size: 1.5, duration: "12s", delay: "-9s", opacity: 0.26, drift: "10px", rise: "165px", warm: false },
  { id: 10, left: "76%", bottom: "28%", size: 1.5, duration: "9s", delay: "-3s", opacity: 0.48, drift: "-12px", rise: "155px", warm: true },
];

export function DarksignBackdrop({ className }: DarksignBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 select-none overflow-hidden",
        className
      )}
    >
      {/* Subtle atmospheric sky wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_72%_28%,rgba(31,38,51,0.52),rgba(18,22,32,0.34)_48%,#0B0E14_82%)]" />

      {/* Warm low horizon ember haze */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_72%_26%,rgba(217,119,66,0.13),rgba(159,78,36,0.04)_46%,transparent_72%)]" />

      {/* Subtle Darksign eclipse ring positioned upper-right / center-right */}
      <div className="absolute right-[-18%] top-[-8%] h-[420px] w-[420px] sm:right-[-6%] sm:top-[-6%] sm:h-[520px] sm:w-[520px] lg:right-[4%] lg:top-[-4%] lg:h-[600px] lg:w-[600px]">
        <svg
          viewBox="0 0 600 600"
          className="h-full w-full opacity-90"
          fill="none"
        >
          <defs>
            <radialGradient id="jg-eclipse-aura" cx="50%" cy="50%" r="50%">
              <stop offset="32%" stopColor="#0B0E14" stopOpacity="0" />
              <stop offset="47%" stopColor="#9F4E24" stopOpacity="0.16" />
              <stop offset="53%" stopColor="#D97742" stopOpacity="0.34" />
              <stop offset="59%" stopColor="#E88D5A" stopOpacity="0.14" />
              <stop offset="76%" stopColor="#9F4E24" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#0B0E14" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="jg-darksign-ring" x1="150" y1="120" x2="450" y2="480" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E88D5A" stopOpacity="0.72" />
              <stop offset="34%" stopColor="#D97742" stopOpacity="0.52" />
              <stop offset="68%" stopColor="#9F4E24" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C6A46C" stopOpacity="0.44" />
            </linearGradient>

            <linearGradient id="jg-darksign-arc" x1="180" y1="420" x2="420" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D97742" stopOpacity="0" />
              <stop offset="45%" stopColor="#E88D5A" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#D97742" stopOpacity="0" />
            </linearGradient>

            <filter id="jg-eclipse-blur" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          {/* Outer soft corona glow */}
          <circle cx="300" cy="300" r="245" fill="url(#jg-eclipse-aura)" />

          {/* Faint concentric rune circle */}
          <circle
            cx="300"
            cy="300"
            r="214"
            stroke="rgba(198,164,108,0.08)"
            strokeWidth="0.9"
            strokeDasharray="3 10"
          />

          {/* Soft blurred ember halo behind the eclipse rim */}
          <circle
            cx="300"
            cy="300"
            r="160"
            stroke="rgba(217,119,66,0.42)"
            strokeWidth="9"
            filter="url(#jg-eclipse-blur)"
          />

          {/* Asymmetric burning flare dripping lightly along top-right */}
          <path
            d="M172 204 A160 160 0 0 1 432 212"
            stroke="url(#jg-darksign-arc)"
            strokeWidth="4.5"
            strokeLinecap="round"
            filter="url(#jg-eclipse-blur)"
          />

          {/* Crisp eclipse corona rim */}
          <circle
            cx="300"
            cy="300"
            r="160"
            stroke="url(#jg-darksign-ring)"
            strokeWidth="1.5"
          />

          {/* Faint inner ember seam */}
          <circle
            cx="300"
            cy="300"
            r="154"
            fill="#0B0E14"
            fillOpacity="0.88"
            stroke="rgba(232,141,90,0.16)"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Layered misty mountains & distant gothic citadel silhouettes */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[56%] w-full min-h-[260px]"
        fill="none"
      >
        <defs>
          <linearGradient id="jg-mist-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2230" stopOpacity="0" />
            <stop offset="52%" stopColor="#1F2633" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0B0E14" stopOpacity="0.92" />
          </linearGradient>

          <linearGradient id="jg-ridge-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F2633" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#0B0E14" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="jg-ridge-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#181F2C" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#0B0E14" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="jg-ridge-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#131823" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#0B0E14" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Distant mountain range */}
        <path
          d="M0 305 L110 250 L215 278 L350 202 L465 245 L610 186 L735 234 L860 176 L975 218 L1115 162 L1245 224 L1340 198 L1440 242 L1440 420 L0 420 Z"
          fill="url(#jg-ridge-far)"
        />

        {/* Atmospheric mist veil separating far & mid ranges */}
        <rect x="0" y="180" width="1440" height="190" fill="url(#jg-mist-band)" />

        {/* Distant gothic citadel spires silhouetted on the upper-right ridge */}
        <path
          d="M845 266 L845 232 L852 214 L858 232 L858 248 L874 248 L874 205 L881 178 L888 205 L888 228 L898 228 L898 188 L904 168 L910 188 L910 220 L922 220 L922 142 L927 108 L932 142 L932 216 L944 216 L944 176 L950 156 L956 176 L956 226 L969 226 L969 194 L976 175 L983 194 L983 242 L998 242 L998 222 L1004 208 L1010 222 L1010 272 Z"
          fill="#151B27"
          fillOpacity="0.9"
        />

        {/* Mid mountain slope & ruined ridge */}
        <path
          d="M0 328 L165 266 L295 304 L430 258 L560 296 L705 250 L835 288 L955 248 L1090 292 L1235 252 L1365 286 L1440 264 L1440 420 L0 420 Z"
          fill="url(#jg-ridge-mid)"
        />

        {/* Foreground ridge framing bottom horizon */}
        <path
          d="M0 368 L140 330 L285 352 L440 318 L615 358 L770 326 L925 350 L1080 314 L1235 344 L1385 322 L1440 336 L1440 420 L0 420 Z"
          fill="url(#jg-ridge-near)"
        />
      </svg>

      {/* Subtle film/fog grain */}
      <div className="fog-grain absolute inset-0" />

      {/* Rising ember motes (strictly gated by prefers-reduced-motion in globals.css) */}
      <div className="absolute inset-0">
        {EMBER_MOTES.map((mote) => {
          const style: CSSProperties = {
            left: mote.left,
            bottom: mote.bottom,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            "--mote-duration": mote.duration,
            "--mote-delay": mote.delay,
            "--mote-opacity": String(mote.opacity),
            "--mote-drift": mote.drift,
            "--mote-rise": mote.rise,
          } as CSSProperties;

          return (
            <span
              key={mote.id}
              style={style}
              className={cn(
                "ember-mote absolute rounded-full",
                mote.warm
                  ? "bg-ember-glow shadow-[0_0_6px_rgba(232,141,90,0.65)]"
                  : "bg-ember shadow-[0_0_5px_rgba(217,119,66,0.55)]"
              )}
            />
          );
        })}
      </div>

      {/* Edge-blending vignettes into obsidian (#0B0E14) for crisp text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/52 to-obsidian/22" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/72" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_85%_at_50%_50%,transparent_42%,#0B0E14_100%)] opacity-80" />
    </div>
  );
}
