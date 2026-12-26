# Jonrelle Gabrinao — Portfolio

A Next.js App Router portfolio built with TypeScript, Tailwind CSS, Motion and PDF.js. The site has four routes and a personal section at [/#about](http://localhost:3000/#about).

## Local development

Tested with Node.js 22.22.1. The build needs access to Google Fonts. The archive has a local fallback if GitHub is unavailable.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production version, stop the development server and run the following commands.

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Updating the portfolio

| File | What it controls |
| --- | --- |
| [Site](src/data/site.ts) | Introduction, availability, focus areas, email addresses and social links |
| [Projects](src/data/projects.ts) | Featured work, Renshu media, project details and paper metadata |
| [Experience](src/data/experience.ts) | Employment, volunteering, education, recognition, skills and competitions |
| [Personal](src/data/personal.ts) | Ordered Letterboxd favorites, games and Q&A. Update the four films here when they change. |
| [Media guide](public/images/README.md) | Image and video placements |
| [Metadata](src/lib/metadata.ts) | Site origin, share image and public routes |

Home and Projects use the same [GitHub merge](src/lib/github-projects.ts), with hourly revalidation. GitHub access works anonymously. An optional server-side `GITHUB_TOKEN` can be supplied in the local environment to raise the rate limit. Keep credentials out of source control. Review new public repositories and the exclusions before a release.

The bonfire introduction plays on a fresh Home visit once per tab. Use **Rekindle intro** in the footer to replay it. Reduced motion, deep links, reloads and unavailable session storage bypass the automatic introduction.

The archive supports category, topic, page and item links. Try [Rust](http://localhost:3000/projects?topic=Rust) or [a paper](http://localhost:3000/projects?item=aquascout). The drawer loads PDF.js on demand. Keep the worker in `public/pdf.worker.min.mjs` aligned with the installed PDF.js version.

## Contact and release

The contact form creates a local draft. Visitors review it and use their own email app to send it. The separate [validation endpoint](src/app/api/contact/route.ts) accepts small JSON drafts and has no delivery or storage service.

Only publish material cleared for public use. A file under `public/` is accessible even when it has no visible link or carries a noindex header. Keep the résumé disabled until a redacted copy is available.
