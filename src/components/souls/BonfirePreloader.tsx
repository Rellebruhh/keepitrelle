"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { CoiledSwordSvg } from "./CoiledSwordSvg";

const BonfireContext = createContext({ replay: () => {} });
export const useBonfirePreloader = () => useContext(BonfireContext);

export function BonfirePreloaderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const overlay = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const start = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const page = content.current!;
    const intro = overlay.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let previous: HTMLElement | null = null;

    function finish() {
      if (!root.hasAttribute("data-kindling")) return;
      clearTimeout(timer);
      delete root.dataset.kindling;
      page.inert = false;
      previous?.focus({ preventScroll: true });
      previous = null;
    }

    function play() {
      if (document.activeElement instanceof HTMLElement)
        previous = document.activeElement;
      page.inert = true;
      intro.focus({ preventScroll: true });
      timer = window.setTimeout(finish, motion.matches ? 650 : 3000);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
    }

    start.current = () => {
      if (root.dataset.kindling) return;
      root.dataset.kindling = "replay";
      play();
    };

    // The initial CSS sequence can already be running before hydration.
    if (root.dataset.kindling) {
      const elapsed = performance.now() - Number(root.dataset.kindling);
      if (motion.matches || elapsed >= 3000) finish();
      else {
        play();
        clearTimeout(timer);
        timer = window.setTimeout(finish, 3000 - elapsed);
      }
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("pagehide", finish);
    window.addEventListener("popstate", finish);
    motion.addEventListener("change", finish);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pagehide", finish);
      window.removeEventListener("popstate", finish);
      motion.removeEventListener("change", finish);
      clearTimeout(timer);
      page.inert = false;
    };
  }, []);

  return (
    <BonfireContext.Provider value={{ replay: () => start.current() }}>
      <div
        ref={overlay}
        className="bonfire"
        tabIndex={-1}
        role="status"
        aria-label="Kindling the flame"
      >
        <div className="relative">
          <CoiledSwordSvg size={260} />
          <div className="coal-bed" aria-hidden="true">
            {Array.from({ length: 19 }, (_, n) => (
              <i
                key={n}
                style={{
                  left: ((n * 47) % 100) + "%",
                  animationDelay: 0.55 + (n % 9) * 0.095 + "s",
                }}
              />
            ))}
          </div>
        </div>
        <p className="text-center font-serif text-3xl italic">
          Kindling the flame
        </p>
        <div className="fireline" />
      </div>
      <div ref={content} className="flex min-h-screen flex-col">
        {children}
      </div>
    </BonfireContext.Provider>
  );
}
