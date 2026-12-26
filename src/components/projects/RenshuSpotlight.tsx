"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Film, LockKeyhole, Play } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function Trailer({
  item,
  paused = false,
}: {
  item: ProjectItem;
  paused?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    if (paused) player.pause();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player);
    function onHide() {
      if (document.hidden) player?.pause();
    }
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [paused]);
  if (!item.trailer) return null;
  return (
    <div className="relative self-center overflow-hidden rounded-sm border border-white/15 bg-black">
      <video
        ref={ref}
        className="aspect-video w-full"
        controls={started}
        onPlay={() => setStarted(true)}
        onEnded={() => setStarted(false)}
        playsInline
        preload="none"
        src={item.trailer.src}
        poster={item.coverImage.src ?? undefined}
        aria-label="Renshu trailer"
        onError={() => setFailed(true)}
      >
        <track
          kind="captions"
          src={item.trailer.captions}
          srcLang="en"
          label="English"
        />
      </video>
      {!started && !failed && (
        <button
          type="button"
          aria-label="Play Renshu trailer"
          className="group absolute inset-0 grid place-items-center bg-black/15 focus-visible:outline-offset-[-4px]"
          onClick={() => {
            const player = ref.current;
            if (!player) return;
            player
              .play()
              .then(() => player.focus({ preventScroll: true }))
              .catch(() => {
                if (player.error) setFailed(true);
              });
          }}
        >
          <span className="grid size-14 place-items-center rounded-full border border-white/80 bg-[#15101e]/80 text-white shadow-lg backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-[#582b7c] sm:size-20">
            <Play
              aria-hidden="true"
              className="ml-1 size-6 fill-current sm:size-9"
            />
          </span>
        </button>
      )}
      {failed && (
        <p role="status" className="p-4 text-sm">
          The trailer is unavailable. You can still open Renshu.
        </p>
      )}
    </div>
  );
}

export function LaunchRenshu() {
  const noticeId = useId();
  return (
    <div>
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={noticeId}
        onClick={(event) => event.currentTarget.focus({ preventScroll: true })}
        className="peer inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-sm border border-[#ad97c7]/40 bg-[#ad97c7]/10 px-5 text-sm font-medium text-[#e0d5ed] hover:border-[#d8baf7]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc1f9]"
      >
        <LockKeyhole size={16} aria-hidden="true" /> Open Renshu
      </button>
      <p
        id={noticeId}
        className="mt-3 max-w-sm text-xs leading-relaxed text-[#c3bfd0] opacity-0 transition-opacity peer-hover:opacity-100 peer-focus:opacity-100 [@media(hover:none)]:opacity-100"
      >
        Renshu is still in testing. You’ll be able to open it here when it’s released.
      </p>
    </div>
  );
}

export function RenshuSpotlight({
  item,
  paused,
}: {
  item: ProjectItem;
  paused: boolean;
}) {
  return (
    <section
      aria-labelledby="renshu-spotlight-heading"
      className="overflow-hidden rounded-lg border border-[#897b9d]/35 bg-[radial-gradient(ellipse_at_top_left,#3c294e,#1c192a_57%,#12141e)] p-5 sm:p-8"
    >
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.22em] text-[#dfc1f9]">
            Featured project
          </p>
          <h2
            id="renshu-spotlight-heading"
            className="mt-2 font-serif text-5xl font-medium leading-none"
          >
            {item.title}
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#d4c5e1]">
          <Film size={15} aria-hidden="true" /> Trailer · 0:45
        </span>
      </header>
      <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr] lg:gap-8">
        <Trailer item={item} paused={paused} />
        <div className="flex flex-col justify-center gap-5">
          <p className="text-[15px] leading-7 text-[#e0dce8]">{item.summary}</p>
          <ul className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm bg-[#cab0f3]/10 px-2.5 py-1 text-xs text-[#dfc8ff]"
              >
                {tag}
              </li>
            ))}
          </ul>
          <LaunchRenshu />
        </div>
      </div>
    </section>
  );
}
