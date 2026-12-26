"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { CoiledSwordSvg } from "./CoiledSwordSvg";

const STORAGE_KEY = "jg-bonfire-seen";
const LIT_DELAY_MS = 700;
const DONE_DELAY_MS = 1420;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BonfirePreloaderContextValue {
  replay: () => void;
  isVisible: boolean;
}

const BonfirePreloaderContext = createContext<BonfirePreloaderContextValue>({
  replay: () => {},
  isVisible: false,
});

export function useBonfirePreloader(): BonfirePreloaderContextValue {
  return useContext(BonfirePreloaderContext);
}

export function BonfirePreloaderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [phase, setPhase] = useState<"kindling" | "lit">("kindling");
  const [runId, setRunId] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    setIsVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
  }, [clearTimers]);

  const startSequence = useCallback(
    (reducedMotion: boolean) => {
      clearTimers();
      setPrefersReduced(reducedMotion);
      setPhase("kindling");
      setRunId((n) => n + 1);
      setIsVisible(true);

      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }

      const litTimer = window.setTimeout(() => {
        setPhase("lit");
      }, reducedMotion ? 320 : LIT_DELAY_MS);

      const doneTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, reducedMotion ? 780 : DONE_DELAY_MS);

      timersRef.current = [litTimer, doneTimer];
    },
    [clearTimers]
  );

  // Initial session-once check on client mount (renders children immediately underneath)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      return;
    }

    const startId = window.setTimeout(() => {
      startSequence(false);
    }, 0);

    return () => {
      window.clearTimeout(startId);
      clearTimers();
    };
  }, [clearTimers, startSequence]);

  // Escape key dismisses overlay and lock background scroll while visible
  useEffect(() => {
    if (!isVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss, isVisible]);

  const replay = useCallback(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    startSequence(reduced);
  }, [startSequence]);

  return (
    <BonfirePreloaderContext.Provider value={{ replay, isVisible }}>
      {children}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="bonfire-preloader"
            role="status"
            aria-live="polite"
            aria-label={
              phase === "kindling" ? "Kindling the flame" : "The flame is lit"
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: EASE_OUT }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian px-6"
          >
            {/* Subtle warm vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(217,119,66,0.09),rgba(11,14,20,0.92)_48%,#0B0E14_100%)]"
            />

            {/* Discreet Skip button */}
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-6 top-6 rounded-sm border border-hairline bg-ash/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ash-text transition-colors hover:border-hairline-ember hover:text-bone focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember"
            >
              Skip
            </button>

            <div
              key={runId}
              className="relative flex flex-col items-center gap-6 text-center"
            >
              <CoiledSwordSvg
                size={190}
                ignited
                animated={!prefersReduced}
                className="drop-shadow-[0_0_24px_rgba(217,119,66,0.16)]"
              />

              <div className="min-h-[2.25rem]">
                <AnimatePresence mode="wait">
                  {phase === "kindling" ? (
                    <motion.p
                      key="kindling"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="font-serif text-2xl italic tracking-wide text-ash-text"
                    >
                      Kindling the flame
                    </motion.p>
                  ) : (
                    <motion.p
                      key="lit"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="font-serif text-2xl italic tracking-wide text-ember-glow"
                    >
                      The flame is lit
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtle ember progress hairline */}
              <div className="h-px w-48 overflow-hidden bg-hairline">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReduced ? 0.55 : 1.28,
                    ease: EASE_OUT,
                  }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="h-full w-full bg-gradient-to-r from-ember-dim via-ember to-ember-glow"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BonfirePreloaderContext.Provider>
  );
}
