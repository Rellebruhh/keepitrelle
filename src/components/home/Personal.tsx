"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { films, games, letterboxd, questions } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tabs = ["Films", "Games", "Q&A"];

function Cover({ file, title }: { file: string; title: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      aria-hidden="true"
      className="cover relative aspect-[2/3] overflow-hidden rounded-sm border border-hairline bg-ash"
    >
      {failed ? (
        <span className="absolute inset-0 grid place-items-center p-3 text-center font-serif text-xl">
          {title}
        </span>
      ) : (
        <Image
          alt=""
          src={"/images/favorites/" + file}
          fill
          unoptimized
          onError={() => setFailed(true)}
          className={
            file === "souls.jpg" || file === "gta.png"
              ? "object-contain"
              : "object-cover"
          }
        />
      )}
    </div>
  );
}

export function Personal() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section
      id="about"
      aria-label="Get to know me"
      className="mx-auto w-full max-w-6xl border-t border-hairline px-6 py-16 sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-7">
        <SectionHeading
          eyebrow="V / Off the clock"
          title="Get to know"
          accent="me."
        />
        <div
          role="tablist"
          aria-label="Personal interests"
          className="flex gap-1 border-b border-hairline"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab}
              ref={(el) => {
                buttons.current[index] = el;
              }}
              id={"personal-" + index}
              role="tab"
              type="button"
              aria-controls="personal-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              className="relative px-4 py-3 text-sm text-ash-text hover:text-bone aria-selected:text-ember-glow"
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                const next = {
                  ArrowLeft: (index + tabs.length - 1) % tabs.length,
                  ArrowRight: (index + 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setActive(next);
                buttons.current[next]?.focus();
              }}
            >
              {tab}
              {index === active && (
                <motion.span
                  layoutId="personal-selection"
                  className="absolute inset-x-2 bottom-0 h-px bg-ember-glow shadow-[0_0_9px_orange]"
                />
              )}
            </button>
          ))}
        </div>
      </div>
      <div
        key={active}
        tabIndex={0}
        role="tabpanel"
        id="personal-panel"
        aria-labelledby={"personal-" + active}
        className="mt-9"
      >
        {active === 0 && (
          <>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:gap-9">
              {films.map(([title, file, year]) => (
                <a
                  key={file}
                  href={letterboxd}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="favorite group"
                >
                  <Cover file={file} title={title} />
                  <p className="mt-4 font-serif text-xl leading-tight group-hover:text-ember-glow sm:text-2xl">
                    {title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-text">
                    {year}
                  </p>
                  <span className="sr-only">View my Letterboxd profile</span>
                </a>
              ))}
            </div>
            <a
              className="mt-7 inline-flex items-center gap-2 text-sm text-ember-glow hover:underline"
              href={letterboxd}
              target="_blank"
              rel="noopener noreferrer"
            >
              My four favorites on Letterboxd{" "}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </>
        )}
        {active === 1 && (
          <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <figure className="grid grid-cols-2 items-center gap-5 self-start md:block">
              <Cover file="titanfall.jpg" title="Titanfall 2" />
              <figcaption className="md:mt-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-rune-gold">
                  Favorite game
                </p>
                <h3 className="my-2 font-serif text-3xl">Titanfall 2</h3>
                <p className="text-sm text-ash-text">Peak storyline.</p>
              </figcaption>
            </figure>
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {games.map(([title, file]) => (
                <figure key={file}>
                  <Cover file={file} title={title} />
                  <figcaption className="mt-3 text-sm leading-snug text-bone">
                    {title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
        {active === 2 &&
          questions.map(([question, answer]) => (
            <details
              key={question}
              className="group border-b border-hairline py-1"
            >
              <summary className="flex list-none items-center justify-between gap-4 py-4 font-serif text-2xl group-open:text-ember-glow hover:text-ember-glow">
                {question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-rune-gold transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-7 text-ash-text">{answer}</p>
            </details>
          ))}
      </div>
    </section>
  );
}
