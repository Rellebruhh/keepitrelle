"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const EASE_EMBER = [0.22, 1, 0.36, 1] as const;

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
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.24),
        ease: EASE_EMBER,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
