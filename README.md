# Jonrelle Gabrinao — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion (`motion/react`), and Lucide icons. Designed with an obsidian-and-ember editorial aesthetic inspired by restrained atmospheric fantasy motifs.

## Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (`src/app/globals.css` design tokens)
- **Motion:** `motion` (`motion/react`) with reduced-motion support
- **Icons:** `lucide-react`
- **Typography:** Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono (via `next/font/google`)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint
npm run build       # Production build
```

## Editing Content

All portfolio copy, links, projects, research, experience, and education live in structured TypeScript files under `src/data/`:

- `src/data/site.ts` — Identity, hero headline, bio, quick stats, disciplines, navigation items, social links, portrait slot, and optional `resumeUrl`.
- `src/data/projects.ts` — Projects and research entries, tags, featured flags, cover/gallery image slots, and external links.
- `src/data/experience.ts` — Career timeline, education showcase, recognitions/credentials, and technical stack matrix.

Look for `// TODO:` comments across those files to swap in your real details.

## Adding Images

Drop photos and screenshots into `public/images/` (`profile/`, `projects/`, `experience/`, `education/`) and update the matching `src` field from `null` to `"/images/..."` in `src/data/`. See [public/images/README.md](public/images/README.md) for recommended filenames and aspect ratios.

To enable a downloadable resume link, add `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/site.ts`.

## Contact Form Delivery

The contact endpoint at `src/app/api/contact/route.ts` validates incoming messages and runs in stub mode out of the box (returning a clear confirmation with a pre-filled `mailto:` fallback). To enable live delivery on Vercel, uncomment the Resend or Formspree block in `src/app/api/contact/route.ts` and configure `RESEND_API_KEY` or `FORMSPREE_ENDPOINT` in your environment variables.

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the project in [Vercel](https://vercel.com/new) — `vercel.json` is preconfigured for Next.js.
3. Add any optional environment variables (`RESEND_API_KEY` or `FORMSPREE_ENDPOINT`).
4. Deploy.
