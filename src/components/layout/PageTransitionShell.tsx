"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const EASE_FOG: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [renderedPath, setRenderedPath] = useState(pathname);
  const [transitionCount, setTransitionCount] = useState(0);

  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setTransitionCount((count) => count + 1);
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] flex-1">
      {transitionCount > 0 && (
        <>
          {/* Restrained hairline ember sweep across the top edge */}
          <motion.div
            key={`sweep-${transitionCount}`}
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0.9 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE_FOG }}
            style={{ transformOrigin: "0% 50%" }}
            className="pointer-events-none fixed left-0 right-0 top-16 z-50 h-px bg-gradient-to-r from-transparent via-ember-glow to-ember"
          />

          {/* Translucent Fog Gate veil fade */}
          <motion.div
            key={`veil-${transitionCount}`}
            aria-hidden="true"
            initial={{ opacity: 0.36 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_FOG }}
            className="pointer-events-none fixed inset-0 top-16 z-30 bg-[radial-gradient(ellipse_at_50%_18%,rgba(198,164,108,0.08),rgba(18,22,32,0.55)_42%,rgba(11,14,20,0.85)_100%)]"
          />
        </>
      )}

      {/* Gentle vertical settle — skipped on initial SSR mount so LCP is instant */}
      <motion.div
        key={`content-${transitionCount}`}
        initial={transitionCount > 0 ? { opacity: 0.72, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE_FOG }}
      >
        {children}
      </motion.div>
    </main>
  );
}
