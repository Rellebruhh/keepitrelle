import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-10rem)] items-center justify-center overflow-hidden px-6 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(217,119,66,0.08),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-rune-gold">
          404 / Unkindled Path
        </p>

        <div className="my-7 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-hairline-ember" />
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-ember"
          >
            <path
              d="M7 1L13 7L7 13L1 7L7 1Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="7" cy="7" r="1.75" fill="currentColor" />
          </svg>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-hairline-ember" />
        </div>

        <h1 className="font-serif text-5xl font-medium tracking-tight text-bone sm:text-6xl">
          Lost in the{" "}
          <span className="italic text-ember-glow">Fog</span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ash-text sm:text-base">
          The page you sought has drifted beyond the light. Return home to the
          bonfire, or continue exploring projects and research.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-ember/50 bg-ember/10 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:border-ember hover:bg-ember/20 sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-ember-glow" aria-hidden="true" />
            Return Home
          </Link>

          <Link
            href="/projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-hairline bg-ash px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ash-text transition-colors duration-300 hover:border-hairline-ember hover:text-bone sm:w-auto"
          >
            <Compass className="h-3.5 w-3.5 text-rune-gold" aria-hidden="true" />
            Projects &amp; Research
          </Link>
        </div>
      </div>
    </section>
  );
}
