# Portfolio Images Guide

Drop your photographs, diagrams, and screenshots into the folders below. Next.js serves files from `public/` directly at the root URL (for example, `public/images/profile/portrait.jpg` maps to `"/images/profile/portrait.jpg"`).

Until a slot's `src` field is set in `src/data/*.ts`, the portfolio renders a refined placeholder frame displaying the exact suggested path so nothing looks broken.

## Supported Formats

Next.js Image Optimization is configured for modern formats automatically:

- **Preferred:** `.jpg` / `.jpeg` (photos), `.png` (UI captures or crisp diagrams), `.webp`, or `.avif`
- **Tip:** Keep source images under ~2 MB each and at least `1600px` wide for landscape slots or `1000px` wide for portraits. Next.js automatically optimizes and serves AVIF/WebP variants.

## Directory Structure & Recommended Ratios

| Folder | Suggested Filename(s) | Aspect Ratio | Minimum Size | Referenced In |
| --- | --- | --- | --- | --- |
| `public/images/profile/` | `portrait.jpg` | `4:5` or `3:4` (portrait) | `1000 × 1250` | `src/data/site.ts` (`portrait.src`) |
| `public/images/projects/` | `project-01.jpg`, `project-02.jpg`, `project-03.jpg` | `16:10` (landscape) | `1600 × 1000` | `src/data/projects.ts` (`coverImage.src`) |
| `public/images/projects/` | `research-01.jpg`, `research-02.jpg`, `research-03.jpg` | `16:10` (landscape) | `1600 × 1000` | `src/data/projects.ts` (`coverImage.src`) |
| `public/images/projects/` | `*-detail-01.jpg`, `*-diagram.png` (optional galleries) | `16:10` or `16:9` | `1600 × 1000` | `src/data/projects.ts` (`gallery[].src`) |
| `public/images/experience/` | `role-01.jpg`, `role-02.jpg`, `role-03.jpg` | `16:10` (landscape) | `1440 × 900` | `src/data/experience.ts` (`experiences[].media.src`) |
| `public/images/education/` | `university-campus.jpg`, etc. | `16:10` (landscape) | `1600 × 1000` | `src/data/experience.ts` (`education[].media.src`) |

## How to Activate an Image

1. Place your image file inside the matching folder (using the suggested filename or your own).
2. Open the corresponding data file (`src/data/site.ts`, `src/data/projects.ts`, or `src/data/experience.ts`).
3. Replace `src: null` with the root-relative path, for example:

```ts
coverImage: {
  src: "/images/projects/project-01.jpg",
  alt: "Describe what is visible in the image",
  placeholderHint: "/images/projects/project-01.jpg",
}
```

4. Optionally place a resume PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/site.ts`.
