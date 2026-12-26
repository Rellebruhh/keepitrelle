"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface CoiledSwordSvgProps {
  className?: string;
  ignited?: boolean;
  animated?: boolean;
  size?: number;
}

const EASE_EMBER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CoiledSwordSvg({
  className,
  ignited = true,
  animated = false,
  size = 180,
}: CoiledSwordSvgProps) {
  const uid = useId().replace(/:/g, "");
  const bladeGradId = `jg-blade-${uid}`;
  const emberGradId = `jg-ember-${uid}`;
  const auraGradId = `jg-aura-${uid}`;
  const glowFilterId = `jg-glow-${uid}`;

  const height = size;
  const width = Math.round(size * (200 / 240));

  return (
    <svg
      viewBox="0 0 200 240"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      <defs>
        <linearGradient id={bladeGradId} x1="100" y1="22" x2="100" y2="206" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4254" />
          <stop offset="48%" stopColor="#212734" />
          <stop offset="100%" stopColor="#121620" />
        </linearGradient>

        <linearGradient id={emberGradId} x1="100" y1="206" x2="100" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9F4E24" />
          <stop offset="45%" stopColor="#D97742" />
          <stop offset="100%" stopColor="#E88D5A" />
        </linearGradient>

        <radialGradient id={auraGradId} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#D97742" stopOpacity="0.22" />
          <stop offset="52%" stopColor="#9F4E24" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#0B0E14" stopOpacity="0" />
        </radialGradient>

        <filter id={glowFilterId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ambient bonfire glow */}
      {ignited && (
        <motion.circle
          cx="100"
          cy="142"
          r="84"
          fill={`url(#${auraGradId})`}
          initial={animated ? { opacity: 0, scale: 0.9 } : undefined}
          animate={animated ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.95, ease: EASE_EMBER }}
          style={{ transformOrigin: "100px 142px" }}
        />
      )}

      {/* Concentric thin rune rings */}
      <motion.circle
        cx="100"
        cy="126"
        r="78"
        stroke="rgba(198,164,108,0.14)"
        strokeWidth="0.7"
        initial={animated ? { opacity: 0 } : undefined}
        animate={animated ? { opacity: 1 } : undefined}
        transition={{ duration: 0.7, ease: EASE_EMBER }}
      />
      <motion.circle
        cx="100"
        cy="126"
        r="64"
        stroke="rgba(239,234,226,0.08)"
        strokeWidth="0.6"
        strokeDasharray="2 5"
        initial={animated ? { opacity: 0, rotate: -8 } : undefined}
        animate={animated ? { opacity: 1, rotate: 0 } : undefined}
        transition={{ duration: 0.9, ease: EASE_EMBER }}
        style={{ transformOrigin: "100px 126px" }}
      />

      {/* Cardinal rune ticks */}
      <g stroke="rgba(198,164,108,0.28)" strokeWidth="0.8">
        <line x1="100" y1="44" x2="100" y2="51" />
        <line x1="100" y1="201" x2="100" y2="208" />
        <line x1="18" y1="126" x2="25" y2="126" />
        <line x1="175" y1="126" x2="182" y2="126" />
      </g>

      {/* Ash mound & ember bed */}
      <ellipse
        cx="100"
        cy="204"
        rx="44"
        ry="7.5"
        fill="#121620"
        stroke="rgba(239,234,226,0.09)"
        strokeWidth="0.7"
      />
      {ignited && (
        <motion.ellipse
          cx="100"
          cy="203"
          rx="24"
          ry="3.8"
          fill="rgba(217,119,66,0.28)"
          filter={`url(#${glowFilterId})`}
          initial={animated ? { opacity: 0, scaleX: 0.5 } : undefined}
          animate={animated ? { opacity: 1, scaleX: 1 } : undefined}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_EMBER }}
          style={{ transformOrigin: "100px 203px" }}
        />
      )}

      {/* Back spiral coil loops (behind blade) */}
      <g stroke="#262C3B" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M107 183 C117 177, 117 169, 100 164 C84 159, 84 151, 93 145" />
        <path d="M107 141 C116 135, 115 127, 100 122 C86 117, 86 110, 94 104" />
      </g>

      {/* Forged-iron blade core (planted downward into ash) */}
      <path
        d="M95.5 84 L104.5 84 L106 108 L103 196 L100 205 L97 196 L94 108 Z"
        fill={`url(#${bladeGradId})`}
        stroke="rgba(239,234,226,0.24)"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />

      {/* Blade central edge highlight */}
      <line
        x1="100"
        y1="88"
        x2="100"
        y2="200"
        stroke={ignited ? "rgba(232,141,90,0.45)" : "rgba(239,234,226,0.16)"}
        strokeWidth="0.85"
      />

      {/* Tapered subtle ember core tracing upward */}
      {ignited && (
        <motion.path
          d="M100 202 L100 84"
          stroke={`url(#${emberGradId})`}
          strokeWidth="1.25"
          strokeLinecap="round"
          filter={`url(#${glowFilterId})`}
          initial={animated ? { pathLength: 0, opacity: 0.25 } : undefined}
          animate={animated ? { pathLength: 1, opacity: 0.9 } : undefined}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_EMBER }}
        />
      )}

      {/* Front helical coil wrapping around blade */}
      <path
        d="M94 190 C84 184, 86 175, 101 169 C116 163, 115 153, 99 147 C85 141, 86 131, 101 125 C114 119, 112 109, 99 103 C90 99, 89 92, 97 86"
        stroke="#2B3242"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M94 190 C84 184, 86 175, 101 169 C116 163, 115 153, 99 147 C85 141, 86 131, 101 125 C114 119, 112 109, 99 103 C90 99, 89 92, 97 86"
        stroke="rgba(239,234,226,0.18)"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ember filament ignited along the front spiral coil */}
      {ignited && (
        <motion.path
          d="M94 190 C84 184, 86 175, 101 169 C116 163, 115 153, 99 147 C85 141, 86 131, 101 125 C114 119, 112 109, 99 103 C90 99, 89 92, 97 86"
          stroke={`url(#${emberGradId})`}
          strokeWidth="1.45"
          strokeLinecap="round"
          filter={`url(#${glowFilterId})`}
          fill="none"
          initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
          animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.95, delay: 0.16, ease: EASE_EMBER }}
        />
      )}

      {/* Twisted curved crossguard */}
      <path
        d="M68 78 C77 82, 89 85, 100 86 C111 85, 123 81, 132 75 C124 85, 113 89, 100 90 C87 89, 75 86, 68 78 Z"
        fill="#232938"
        stroke="rgba(239,234,226,0.28)"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
      <path
        d="M74 84 C83 78, 92 78, 100 81 C108 78, 117 79, 126 84"
        stroke={ignited ? "rgba(232,141,90,0.55)" : "rgba(239,234,226,0.18)"}
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Grip */}
      <path
        d="M97 46 L103 46 L102 82 L98 82 Z"
        fill="#191F2C"
        stroke="rgba(239,234,226,0.22)"
        strokeWidth="0.8"
      />
      <g stroke="rgba(198,164,108,0.25)" strokeWidth="0.7">
        <line x1="97.3" y1="54" x2="102.7" y2="56" />
        <line x1="97.5" y1="62" x2="102.5" y2="64" />
        <line x1="97.8" y1="70" x2="102.2" y2="72" />
      </g>

      {/* Ringed pommel */}
      <circle
        cx="100"
        cy="38.5"
        r="6.2"
        fill="#141923"
        stroke="rgba(239,234,226,0.32)"
        strokeWidth="0.9"
      />
      <circle
        cx="100"
        cy="38.5"
        r="2.4"
        fill={ignited ? "#D97742" : "#2B3242"}
        fillOpacity={ignited ? 0.85 : 1}
      />

      {/* Restrained ember wisp rising near crossguard & base */}
      {ignited && (
        <motion.path
          d="M100 198 C91 186, 108 173, 100 158 C95 148, 104 140, 100 131"
          stroke={`url(#${emberGradId})`}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.65"
          fill="none"
          initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
          animate={animated ? { pathLength: 1, opacity: 0.7 } : undefined}
          transition={{ duration: 0.85, delay: 0.28, ease: EASE_EMBER }}
        />
      )}
    </svg>
  );
}
