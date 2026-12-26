"use client";

import { useId, type ReactNode } from "react";
import { motion } from "motion/react";

const EASE_EMBER = [0.2, 0.8, 0.2, 1] as const;

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  fade?: boolean;
}

export function HeroReveal({
  children,
  className,
  delay = 0,
  fade = true,
}: HeroRevealProps) {
  return (
    <motion.div
      initial={{ opacity: fade ? 0 : 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EASE_EMBER }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EASE_EMBER }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function StaggerItem({ children, index, className }: StaggerItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.62,
        delay: Math.min(index * 0.08, 0.24),
        ease: EASE_EMBER,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineRiseProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Masked line-rise reveal inspired by editorial kinetic typography. */
export function LineRise({ children, className, delay = 0 }: LineRiseProps) {
  return (
    <span className={className ? `block overflow-hidden ${className}` : "block overflow-hidden"}>
      <motion.span
        className="block origin-bottom-left"
        initial={{ y: "92%", rotate: 1.1 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.78, delay, ease: EASE_EMBER }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface EmberUnderlineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Draws a delicate ember hairline beneath the focal headline accent word. */
export function EmberUnderline({
  children,
  className,
  delay = 0.42,
}: EmberUnderlineProps) {
  const gradId = useId();
  return (
    <span className={className ? `relative inline-block ${className}` : "relative inline-block"}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 12"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-[0.14em] min-h-[6px] w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D97742" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#E88D5A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C6A46C" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <motion.path
          d="M2 8.5C58 3.5 142 3 218 7.5"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: EASE_EMBER }}
        />
      </svg>
    </span>
  );
}
