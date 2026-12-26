// TODO: Replace these 6 template entries with your real engineering projects and
// research papers. Keep exactly 1 project and 1 research item marked `featured: true`
// so the Home page surfaces a balanced pair of teasers.
// Drop cover and gallery images into `public/images/projects/` and replace `src: null`.

export type WorkCategory = "project" | "research";

export type WorkStatus =
  | "Published"
  | "In Progress"
  | "Completed"
  | "Open Source";

export interface ProjectImageSlot {
  src: string | null;
  alt: string;
  placeholderHint: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  year: string;
  role: string;
  status?: WorkStatus;
  featured: boolean;
  summary: string;
  description: string[];
  highlights: string[];
  tags: string[];
  coverImage: ProjectImageSlot;
  gallery?: ProjectImageSlot[];
  links: {
    github?: string;
    demo?: string;
    paper?: string;
  };
}

export const projects: ProjectItem[] = [
  {
    id: "project-01",
    slug: "template-evaluation-workbench",
    title: "Model Evaluation Workbench",
    category: "project",
    // TODO: Update year, role, status, and title with your flagship engineering build.
    year: "2026",
    role: "Lead Engineer [Placeholder]",
    status: "Open Source",
    featured: true,
    summary:
      "Placeholder template card: an interactive workspace for running regression suites, comparing model checkpoints, and inspecting failure slices side by side.",
    description: [
      "Replace this paragraph with the concrete problem your flagship project solved, who used it, and the core architectural constraint that shaped your design decisions.",
      "Replace this second paragraph with implementation highlights — how data moved through the system, which bottlenecks you measured, and what you would refine in a subsequent iteration.",
    ],
    highlights: [
      "Placeholder metric: reduced evaluation turnaround time by X% through batched caching.",
      "Placeholder architecture note: typed ingestion schema supporting reproducible run manifests.",
      "Placeholder outcome: adopted by [N] collaborators or open-source contributors.",
    ],
    tags: ["TypeScript", "Next.js", "Python", "Evaluation", "Data Pipelines"],
    coverImage: {
      // TODO: Add image at `public/images/projects/project-01.jpg`.
      src: null,
      alt: "Cover image placeholder for Model Evaluation Workbench",
      placeholderHint: "/images/projects/project-01.jpg",
      caption: "Primary dashboard screenshot or architecture diagram.",
    },
    gallery: [
      {
        src: null,
        alt: "Detail view placeholder for Model Evaluation Workbench run comparison",
        placeholderHint: "/images/projects/project-01-detail-a.jpg",
        caption: "Side-by-side checkpoint comparison view (placeholder).",
      },
      {
        src: null,
        alt: "Detail view placeholder for Model Evaluation Workbench pipeline diagram",
        placeholderHint: "/images/projects/project-01-detail-b.jpg",
        caption: "End-to-end evaluation pipeline diagram (placeholder).",
      },
    ],
    // TODO: Replace with real repository and live demo URLs, or remove unused keys.
    links: {
      github: "https://github.com/your-github-handle/project-one-placeholder",
      demo: "https://example.com/project-one-demo",
    },
  },
  {
    id: "project-02",
    slug: "template-distributed-task-engine",
    title: "Distributed Job Scheduler",
    category: "project",
    // TODO: Replace with your second engineering project.
    year: "2025",
    role: "Systems Developer [Placeholder]",
    status: "Completed",
    featured: false,
    summary:
      "Placeholder template card: a fault-tolerant scheduling service coordinating background workers, retry policies, and structured telemetry across nodes.",
    description: [
      "Describe the workload this system handled, why an off-the-shelf tool fell short, and how you modeled task state transitions and idempotency guarantees.",
      "Summarize testing methodology — such as fault injection, load benchmarking, or soak tests — that gave you confidence in production readiness.",
    ],
    highlights: [
      "Placeholder metric: sustained X,000 jobs/min with p99 dispatch latency under Y ms.",
      "Placeholder reliability note: exponential backoff with dead-letter inspection queue.",
      "Placeholder tooling note: exposed structured logs and health metrics for tracing.",
    ],
    tags: ["Systems", "Distributed Systems", "TypeScript", "Data Pipelines"],
    coverImage: {
      // TODO: Add image at `public/images/projects/project-02.jpg`.
      src: null,
      alt: "Cover image placeholder for Distributed Job Scheduler",
      placeholderHint: "/images/projects/project-02.jpg",
      caption: "Topology diagram or latency benchmark chart.",
    },
    gallery: [
      {
        src: null,
        alt: "Detail view placeholder for Distributed Job Scheduler trace timeline",
        placeholderHint: "/images/projects/project-02-detail-a.jpg",
        caption: "Worker throughput and queue depth plot (placeholder).",
      },
    ],
    links: {
      // TODO: Replace with real repo link.
      github: "https://github.com/your-github-handle/project-two-placeholder",
    },
  },
  {
    id: "project-03",
    slug: "template-research-knowledge-index",
    title: "Semantic Paper Index",
    category: "project",
    // TODO: Replace with your third engineering project.
    year: "2024",
    role: "Full-Stack Developer [Placeholder]",
    status: "In Progress",
    featured: false,
    summary:
      "Placeholder template card: a lightweight search and citation tool combining lexical filtering with vector retrieval over curated technical literature.",
    description: [
      "Outline the document corpus, indexing pipeline, and hybrid ranking strategy used to keep retrieval fast and citations traceable to exact passages.",
      "Explain the interface decisions that helped readers verify claims quickly without noisy clutter.",
    ],
    highlights: [
      "Placeholder feature: hybrid BM25 + dense embedding retrieval with source highlighting.",
      "Placeholder metric: indexed X,000 document chunks with sub-second query response.",
      "Placeholder roadmap: adding BibTeX export and collaborative reading lists.",
    ],
    tags: ["Next.js", "NLP", "Python", "Evaluation"],
    coverImage: {
      // TODO: Add image at `public/images/projects/project-03.jpg`.
      src: null,
      alt: "Cover image placeholder for Semantic Paper Index",
      placeholderHint: "/images/projects/project-03.jpg",
      caption: "Search results interface or retrieval recall curve.",
    },
    links: {
      // TODO: Replace with real demo or repository links.
      demo: "https://example.com/project-three-demo",
    },
  },
  {
    id: "research-01",
    slug: "template-robustness-benchmark-study",
    title: "Robustness Under Distribution Shift",
    category: "research",
    // TODO: Replace with your flagship paper, thesis, or primary research project.
    year: "2026",
    role: "Primary Author [Placeholder]",
    status: "Published",
    featured: true,
    summary:
      "Placeholder research card: an empirical study measuring calibration drift, failure modes, and lightweight adaptation strategies across shifted evaluation domains.",
    description: [
      "Replace with your abstract opening: state the research question, why existing benchmarks obscure the failure mode, and the core contribution or empirical finding.",
      "Replace with methodology and takeaways: summarize datasets, baselines, ablation controls, and practical implications for deploying models reliably.",
    ],
    highlights: [
      "Placeholder finding: quantified a X-point calibration gap under mild covariate shift.",
      "Placeholder artifact: released reproducible evaluation protocol and baseline scripts.",
      "Placeholder venue: [Conference / Workshop / Journal Name, Year].",
    ],
    tags: ["PyTorch", "Evaluation", "Benchmarks", "Interpretability"],
    coverImage: {
      // TODO: Add image at `public/images/projects/research-01.jpg`.
      src: null,
      alt: "Cover figure placeholder for Robustness Under Distribution Shift",
      placeholderHint: "/images/projects/research-01.jpg",
      caption: "Key paper figure or experimental setup diagram.",
    },
    gallery: [
      {
        src: null,
        alt: "Figure placeholder comparing calibration curves across shifts",
        placeholderHint: "/images/projects/research-01-figure-a.jpg",
        caption: "Figure 1: Calibration curve comparison across domains (placeholder).",
      },
      {
        src: null,
        alt: "Figure placeholder summarizing ablation results",
        placeholderHint: "/images/projects/research-01-figure-b.jpg",
        caption: "Figure 2: Ablation study summary table or plot (placeholder).",
      },
    ],
    // TODO: Replace with real PDF/arXiv/DOI and companion code links.
    links: {
      paper: "https://arxiv.org/abs/0000.00000",
      github: "https://github.com/your-github-handle/research-one-placeholder",
    },
  },
  {
    id: "research-02",
    slug: "template-grounded-language-evaluation",
    title: "Citation Fidelity in Long-Context Models",
    category: "research",
    // TODO: Replace with your second research paper, preprint, or technical report.
    year: "2025",
    role: "Co-Author [Placeholder]",
    status: "In Progress",
    featured: false,
    summary:
      "Placeholder research card: a diagnostic framework testing whether synthesized answers accurately reflect cited source spans in lengthy technical documents.",
    description: [
      "Summarize the gap between surface fluency and verifiable grounding, and describe how your evaluation taxonomy separates unsupported claims from partial paraphrases.",
      "Detail human annotation agreement, automated verifier performance, and limitations left open for future work.",
    ],
    highlights: [
      "Placeholder dataset: curated X annotated claim-source pairs across [N] domains.",
      "Placeholder finding: error rates rise sharply when evidence sits in middle contexts.",
      "Placeholder status: draft manuscript in revision — replace with actual venue.",
    ],
    tags: ["NLP", "Benchmarks", "PyTorch", "Evaluation"],
    coverImage: {
      // TODO: Add image at `public/images/projects/research-02.jpg`.
      src: null,
      alt: "Cover figure placeholder for Citation Fidelity in Long-Context Models",
      placeholderHint: "/images/projects/research-02.jpg",
      caption: "Positional accuracy heatmap or taxonomy overview.",
    },
    gallery: [
      {
        src: null,
        alt: "Figure placeholder showing positional accuracy trends",
        placeholderHint: "/images/projects/research-02-figure-a.jpg",
        caption: "Evidence-position accuracy analysis across context lengths (placeholder).",
      },
    ],
    links: {
      // TODO: Replace with preprint or lab report URL.
      paper: "https://example.com/research-two-preprint",
    },
  },
  {
    id: "research-03",
    slug: "template-efficient-vision-representations",
    title: "Compact Representations for Edge Vision",
    category: "research",
    // TODO: Replace with your third research entry or capstone investigation.
    year: "2024",
    role: "Undergraduate Researcher [Placeholder]",
    status: "Completed",
    featured: false,
    summary:
      "Placeholder research card: investigating pruning and distillation trade-offs to preserve spatial accuracy under tight memory and latency budgets.",
    description: [
      "Describe the target hardware constraint, student-teacher training setup, and baseline comparisons against standard compressed backbones.",
      "Reflect on what transferred cleanly across datasets and where aggressive compression degraded edge-case sensitivity.",
    ],
    highlights: [
      "Placeholder metric: reduced parameter count by X% within Y points of baseline accuracy.",
      "Placeholder method: compared structured pruning against feature-level distillation.",
      "Placeholder deliverable: final technical report and reproducible training configs.",
    ],
    tags: ["Computer Vision", "PyTorch", "Systems", "Interpretability"],
    coverImage: {
      // TODO: Add image at `public/images/projects/research-03.jpg`.
      src: null,
      alt: "Cover figure placeholder for Compact Representations for Edge Vision",
      placeholderHint: "/images/projects/research-03.jpg",
      caption: "Accuracy-versus-latency Pareto frontier plot.",
    },
    links: {
      // TODO: Replace with thesis repository, PDF, or code URL.
      github: "https://github.com/your-github-handle/research-three-placeholder",
      paper: "https://example.com/research-three-report",
    },
  },
];

export const allProjectTags: string[] = Array.from(
  new Set(projects.flatMap((item) => item.tags)),
).sort((a, b) => a.localeCompare(b));
