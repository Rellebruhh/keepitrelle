// Real projects, ongoing research, and research papers with embedded native PDFs.
// Add cover/gallery images into `public/images/projects/` later and replace `src: null`.
// Keep exactly 1 project and 1 research item marked `featured: true` for the Home page.

export type WorkCategory = "project" | "research";

export type WorkStatus =
  | "Published"
  | "In Progress"
  | "Early Development"
  | "Completed"
  | "Open Source"
  | "Planned";

export interface ProjectImageSlot {
  src: string | null;
  alt: string;
  placeholderHint: string;
  caption?: string;
}

export interface PaperPdfMeta {
  url: string;
  fileName: string;
  pages: number;
  sizeLabel: string;
  venue?: string;
  authors?: string[];
  adviser?: string;
  doi?: string;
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
  /** Highlights this item in the dedicated center spotlight on /projects. */
  spotlight?: boolean;
  /** Origin of this entry (curated locally or auto-synced from GitHub). */
  source?: "curated" | "github";
  /** Optional GitHub star count populated by live server sync. */
  stars?: number;
  summary: string;
  description: string[];
  highlights: string[];
  tags: string[];
  coverImage: ProjectImageSlot;
  gallery?: ProjectImageSlot[];
  pdf?: PaperPdfMeta;
  links: {
    github?: string;
    demo?: string;
    paper?: string;
  };
}

export const projects: ProjectItem[] = [
  /* ------------------------------------------------------------------ */
  /*  Center Spotlight (Renshu)                                          */
  /* ------------------------------------------------------------------ */
  {
    id: "renshu",
    slug: "renshu",
    title: "Renshu",
    category: "project",
    year: "2026",
    role: "Creator · Building with Codex",
    status: "In Progress",
    featured: false,
    spotlight: true,
    summary:
      "Something new is currently being built with Codex. Reserved center spotlight — full write-up, screenshots, and repository link coming soon.",
    description: [
      "Renshu is an active project currently in the oven with Codex. This spotlight stays intentionally minimal until the first working build is ready to share publicly.",
    ],
    highlights: [
      "Active build in progress with Codex.",
      "Architecture notes, demo, and preview imagery will be added upon release.",
    ],
    tags: ["In Progress", "Codex"],
    coverImage: {
      // TODO: Drop a preview image at `public/images/projects/renshu.jpg`.
      src: null,
      alt: "Preview image placeholder for Renshu",
      placeholderHint: "/images/projects/renshu.jpg",
      caption: "Renshu preview — coming soon.",
    },
    links: {},
  },

  /* ------------------------------------------------------------------ */
  /*  Research Papers (with native scrollable PDF viewer)                */
  /* ------------------------------------------------------------------ */
  {
    id: "eyedrivesafe",
    slug: "eyedrivesafe",
    title: "EyeDriveSafe: Edge AI Driver Drowsiness Detection",
    category: "research",
    year: "2026",
    role: "Lead Proponent & ML/IoT Engineer",
    status: "Published",
    featured: true,
    summary:
      "Portable, IoT-enabled driver drowsiness detector deploying MobileNetV2 0.35 transfer learning on Arduino Uno Q for real-time facial behavioral analysis.",
    description: [
      "Drowsy driving remains a major road safety hazard in the Philippines. EyeDriveSafe deploys a compact MobileNetV2 0.35 CNN trained on 8,930 images via Edge Impulse onto an Arduino Uno Q, computing rolling Drowsy Frame Ratio (DFR) and Drowsy Episode Count (DEC) metrics to drive a three-tier AWAKE–WARNING–ALERT state machine.",
      "Beyond on-device inference, the system streams live telemetry to a local Flask + Socket.IO dashboard, syncs with Arduino IoT Cloud via MQTT, and generates post-session fatigue reports via GPT-4.1-mini. The viewer includes only the III Paper tab (51 pages).",
    ],
    highlights: [
      "Best STM Research Award (UST SHS TUKLAS 2026) and Best in Research Award (Taguig Science High School).",
      "97.7% validation accuracy, 0.07 validation loss, and 0.98 AUC-ROC (70% controlled simulation accuracy); rated 4.54 / 5 across 30 respondents.",
      "Published codebase and paper archived under Zenodo DOI 10.5281/zenodo.20680096.",
    ],
    tags: ["Computer Vision", "Edge AI", "MobileNetV2", "IoT", "Arduino"],
    coverImage: {
      // TODO: Drop a cover/hardware photo at `public/images/projects/eyedrivesafe.jpg`.
      src: null,
      alt: "EyeDriveSafe hardware prototype placeholder",
      placeholderHint: "/images/projects/eyedrivesafe.jpg",
      caption: "EyeDriveSafe hardware prototype and dashboard (image coming later).",
    },
    pdf: {
      url: "/papers/eyedrivesafe-paper.pdf",
      fileName: "eyedrivesafe-paper.pdf",
      pages: 51,
      sizeLabel: "1.1 MB",
      venue: "Taguig Science High School · STEM Quantitative Research (III Paper Tab)",
      authors: [
        "Jonrelle Mae B. Gabrinao",
        "Anwar G. Abdullah",
        "Jarell S. Alegre",
        "Fernando Miguel T. Cantor",
        "Dongjin M. Constante",
        "James Brian B. Engay",
        "Azriel Henrix J. Erfe",
        "Eugenio Dave A. Tamiao",
      ],
      adviser: "Kristoffer Paulo L. Ramirez",
      doi: "https://doi.org/10.5281/zenodo.20680096",
    },
    links: {
      github:
        "https://github.com/Rellebruhh/EyeDriveSafe-Transfer-Learning-Facial-Behavioral-Analysis-for-Driver-Drowsiness-",
      paper: "/papers/eyedrivesafe-paper.pdf",
    },
  },
  {
    id: "vsd-hl-score",
    slug: "vsd-hemodynamic-load-model",
    title: "Hemodynamic Load (HL) Score Modelling for VSD Stratification",
    category: "research",
    year: "2025",
    role: "Sole Student Researcher",
    status: "Completed",
    featured: false,
    summary:
      "Mathematical model combining positional risk, relative anatomical size, and volume load into a single index for Ventricular Septal Defect risk stratification.",
    description: [
      "Risk assessment for Ventricular Septal Defect (VSD) typically relies on separate echocardiographic metrics. This Regional Science and Technology Fair 2025 study (MCSI – DO15) proposes a unified Hemodynamic Load (HL) score integrating location-based risk (Lλ), relative defect-to-aortic ratio (αVSD/αAo), and volume load (Qp/Qs).",
      "Positional risk weights were calibrated from published outcome data (Cox et al., 2020; n = 350 infants) and evaluated across 200 generated virtual patient cohorts using independent-samples t-tests to test stratification between surgical and conservative profiles.",
    ],
    highlights: [
      "Calibrated subtype-specific Lλ ranges from 0.4–0.6 (muscular) up to 1.3–1.5 (supracristal/malalignment).",
      "Demonstrated statistically significant separation between high- and low-risk virtual cohorts.",
      "Explicitly frames prospective patient-level clinical validation as required before adoption.",
    ],
    tags: ["Mathematical Modeling", "Computational Medicine", "Statistics"],
    coverImage: {
      // TODO: Drop a key figure/plot at `public/images/projects/vsd-hl-score.jpg`.
      src: null,
      alt: "VSD Hemodynamic Load model figure placeholder",
      placeholderHint: "/images/projects/vsd-hl-score.jpg",
      caption: "Key model curve or stratification chart (image coming later).",
    },
    pdf: {
      url: "/papers/vsd-hemodynamic-load-math-paper.pdf",
      fileName: "vsd-hemodynamic-load-math-paper.pdf",
      pages: 41,
      sizeLabel: "640 KB",
      venue: "Regional Science and Technology Fair 2025 · MCSI – DO15",
      authors: ["Jonrelle Mae B. Gabrinao"],
      adviser: "Kristoffer Paulo L. Ramirez, PhD",
    },
    links: {
      paper: "/papers/vsd-hemodynamic-load-math-paper.pdf",
    },
  },
  {
    id: "vox-transport-box",
    slug: "vox-medical-transport-box",
    title: "VOX: Multi-Energy Powered Medical Transport Box",
    category: "research",
    year: "2026",
    role: "Co-Author & Embedded Systems Builder",
    status: "Completed",
    featured: false,
    summary:
      "Active thermoelectric medical cooler with AC/battery/solar switching, ESP32 sensor telemetry, and rapid visual temperature-compliance indicators.",
    description: [
      "Built for BRAINIAC: Clash of the Sci-Tech Champs (Robotics, Advanced Level), VOX targets cold-chain reliability during short medical transport transitions in tropical, resource-constrained Philippine settings.",
      "The prototype combines a TEC1-12706 Peltier module, passive insulation, AC/battery/solar multi-source switching, DHT22 sensing, and an I2C LCD with an integrity score indicator.",
    ],
    highlights: [
      "2nd Runner-Up at BRAINIAC: Clash of the Sci-Tech Champs (Robotics, Advanced Level).",
      "Achieved ≤2 s mobile monitoring latency (≤10 s target), ≤5 s LCD compliance checks, and seamless power switching.",
      "Documented real hardware limits: chamber reached 8–15 °C (vs. 2–8 °C target) and ≤4 h battery endurance (vs. ≥8 h).",
    ],
    tags: ["Robotics", "Embedded Systems", "ESP32", "IoT"],
    coverImage: {
      // TODO: Drop a VOX prototype photo at `public/images/projects/vox.jpg`.
      src: null,
      alt: "VOX medical transport box prototype placeholder",
      placeholderHint: "/images/projects/vox.jpg",
      caption: "VOX enclosure and wiring diagram (image coming later).",
    },
    pdf: {
      url: "/papers/vox-medical-transport-box.pdf",
      fileName: "vox-medical-transport-box.pdf",
      pages: 13,
      sizeLabel: "376 KB",
      venue: "BRAINIAC: Clash of the Sci-Tech Champs · Robotics (Advanced Level)",
      authors: [
        "Jonrelle Mae Gabrinao",
        "Gin Xerxes Guevarra",
        "Qwynzy Gien Solinap",
      ],
      adviser: "Kristoffer Paulo Ramirez",
    },
    links: {
      paper: "/papers/vox-medical-transport-box.pdf",
    },
  },
  {
    id: "aquascout",
    slug: "aquascout",
    title: "AquaScout: Prototype Boat for Tracking Water Quality",
    category: "research",
    year: "2025",
    role: "Lead Proponent & Embedded Systems Researcher",
    status: "Completed",
    featured: false,
    summary:
      "Low-cost Arduino Nano proof-of-concept boat integrating pH, temperature, and TDS sensors with real-time wireless water quality monitoring.",
    description: [
      "Addressing freshwater degradation in Philippine ecosystems such as Laguna de Bay, Taal Lake, and the Pasig River, AquaScout evaluates an affordable Arduino Nano monitoring boat equipped with pH, temperature, and Total Dissolved Solids (TDS) sensors.",
      "Using a pre-experimental controlled design, sensor outputs were validated against certified standard solutions alongside buoyancy, physical stability, and wireless transmission tests.",
    ],
    highlights: [
      "Low sensor MAE against certified standards: pH = 0.2, Temp = 0.3, and TDS = 11.",
      "Stability rated 4.7 / 5, buoyancy 5 / 5, and >95% data transmission accuracy within 25 m.",
      "54-page quantitative study establishing a foundation for autonomous water-quality navigation.",
    ],
    tags: ["IoT", "Arduino", "Embedded Systems", "Environmental Tech"],
    coverImage: {
      src: null,
      alt: "AquaScout prototype boat placeholder",
      placeholderHint: "/images/projects/aquascout.jpg",
      caption: "AquaScout water-quality boat prototype (image coming later).",
    },
    pdf: {
      url: "/papers/aquascout-paper.pdf",
      fileName: "aquascout-paper.pdf",
      pages: 54,
      sizeLabel: "1.5 MB",
      venue: "Taguig Science High School · STEM Quantitative Research Proposal",
      authors: [
        "Jonrelle Mae B. Gabrinao",
        "Anwar G. Abdullah",
        "Jarell S. Alegre",
        "Fernando Miguel T. Cantor",
        "Dongjin M. Constante",
        "James Brian B. Engay",
        "Azriel Henrix J. Erfe",
        "Eugenio Dave A. Tamiao",
      ],
      adviser: "Kristoffer Paulo L. Ramirez",
    },
    links: {
      paper: "/papers/aquascout-paper.pdf",
    },
  },
  {
    id: "digital-sum-math-2024",
    slug: "digital-sum-pattern-math-2024",
    title: "Digital Sum Patterns in Consecutive Natural Numbers",
    category: "research",
    year: "2024",
    role: "Co-Author · Precalculus Mathematical Investigation",
    status: "Completed",
    featured: false,
    summary:
      "Collaborative 2024 mathematical investigation conjecturing, testing, and justifying digital-sum invariants for consecutive numbers ending in a multiple of three raised to itself.",
    description: [
      "A 38-page collaborative Precalculus investigation exploring patterns in the digital sums of sums of three consecutive natural numbers where the final term is a multiple of three raised to itself.",
      "Structured through systematic exploration, conjecture formulation, empirical testing across large integers, and deductive justification of three modulo-3 residue classes.",
    ],
    highlights: [
      "Formulated and tested three conjectures yielding invariant digital sums of 3 (aₙ = 3n−2), 9 (aₙ = 3n−1), and 9 (aₙ = 3n).",
      "Co-authored with 9 classmates under Precalculus faculty adviser John Cyrus E. Agustin (Nov 2024).",
    ],
    tags: ["Mathematical Modeling", "Number Theory", "Statistics"],
    coverImage: {
      src: null,
      alt: "Digital sum mathematical investigation placeholder",
      placeholderHint: "/images/projects/digital-sum-2024.jpg",
      caption: "Mathematical investigation manuscript (image coming later).",
    },
    pdf: {
      url: "/papers/digital-sum-pattern-math-2024.pdf",
      fileName: "digital-sum-pattern-math-2024.pdf",
      pages: 38,
      sizeLabel: "393 KB",
      venue: "Taguig Science High School · Precalculus Investigation (Nov 2024)",
      authors: [
        "Azriel Henrix J. Erfe",
        "James Brian B. Engay",
        "Jarell S. Alegre",
        "John Robert S. Galera",
        "Jonrelle Mae B. Gabrinao",
        "Ayesah Mae M. Angelo",
        "Charisse Blessie V. San Juan",
        "Jazzmine Liana S. Mariano",
        "Kimi Ananda C. Imson",
        "Sydny Ryz Cameron P. Arago",
      ],
      adviser: "John Cyrus E. Agustin",
    },
    links: {
      paper: "/papers/digital-sum-pattern-math-2024.pdf",
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Ongoing Research                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: "shrinkitdown",
    slug: "shrinkitdown",
    title: "ShrinkItDown",
    category: "research",
    year: "2026",
    role: "Researcher · Ongoing Study",
    status: "In Progress",
    featured: false,
    summary:
      "Ongoing research study exploring model compression and AI quantization. Manuscript, benchmarks, and results will be published here as experiments progress.",
    description: [
      "ShrinkItDown is an active, ongoing research effort tied to my current focus on AI quantization and efficient computing.",
      "TODO: Add problem statement, experimental setup, baseline precision formats, and manuscript PDF once the initial draft is ready.",
    ],
    highlights: [
      "Status: active research in progress — no PDF attached yet.",
      "Aligned with current interests in AI Quantization and hardware-aware compute.",
    ],
    tags: ["AI Quantization", "Model Compression", "In Progress"],
    coverImage: {
      // TODO: Drop a cover/plot at `public/images/projects/shrinkitdown.jpg`.
      src: null,
      alt: "ShrinkItDown ongoing research placeholder",
      placeholderHint: "/images/projects/shrinkitdown.jpg",
      caption: "ShrinkItDown benchmark figures — coming later.",
    },
    links: {},
  },

  /* ------------------------------------------------------------------ */
  /*  Open-Source GitHub Projects                                        */
  /* ------------------------------------------------------------------ */
  {
    id: "surecure",
    slug: "surecure",
    title: "SureCure",
    category: "project",
    year: "2026",
    role: "ML Lead · PJDSC 2026 Top 10 National Finalist",
    status: "Open Source",
    featured: true,
    summary:
      "Android screening tool for 20 Philippine OTC medicines and vitamins using ResNet-18, a conformally calibrated Mahalanobis guard, OCR, and FDA PH records.",
    description: [
      "Built for the Philippine Junior Data Science Challenge 2026 (Top 10 National Finalists), SureCure gives consumers a fast way to screen common over-the-counter medicines and vitamins for suspected counterfeits.",
      "Users capture the pack front and barcode/lot/expiry panel. A fine-tuned ResNet-18 identifies the product, a conformally calibrated Mahalanobis distance guard flags unsupported packs, and on-device OCR cross-checks extracted codes against Food and Drug Administration (FDA) Philippines records.",
    ],
    highlights: [
      "Top 10 National Finalist at the Philippine Junior Data Science Challenge 2026.",
      "Combines fine-tuned ResNet-18 classification with conformal Mahalanobis out-of-distribution rejection.",
      "On-device OCR and structured comparison against FDA Philippines reference tables.",
    ],
    tags: ["Computer Vision", "PyTorch", "ResNet-18", "Python", "Open Source"],
    coverImage: {
      // TODO: Drop a SureCure screenshot at `public/images/projects/surecure.jpg`.
      src: null,
      alt: "SureCure mobile app and model pipeline placeholder",
      placeholderHint: "/images/projects/surecure.jpg",
      caption: "SureCure app flow and evaluation curves (image coming later).",
    },
    links: {
      github: "https://github.com/Rellebruhh/SureCure",
    },
  },
  {
    id: "similaire",
    slug: "similaire",
    title: "Similaire",
    category: "project",
    year: "2026",
    role: "Author & Systems Builder",
    status: "Early Development",
    featured: false,
    summary:
      "A catalog indexing software across 19 public sources with a Go harvester and Rust deduplication/safety engine to help builders map existing ideas.",
    description: [
      "Similaire aims to catalog software across public indexes, APIs, and launch sites so builders can inspect existing solutions before starting something new.",
      "Currently in early development: the data contract, safety policy, and fixture suites are in place. A Go harvester (`services/harvester/`) gathers metadata while a network-free Rust engine (`services/engine/`) cleans text, enforces safety gates, and merges duplicates.",
    ],
    highlights: [
      "Strict separation between Go network harvesting and a sandboxed, no-network Rust processing engine.",
      "Contract-first schema and policy-as-code takedown/safety rules reviewed via pull requests.",
      "Planned web frontend and MCP server layers under active development.",
    ],
    tags: ["Rust", "Go", "Systems", "Data Pipelines", "Open Source"],
    coverImage: {
      // TODO: Drop a Similaire architecture diagram at `public/images/projects/similaire.jpg`.
      src: null,
      alt: "Similaire system architecture placeholder",
      placeholderHint: "/images/projects/similaire.jpg",
      caption: "Harvester and Rust safety-engine pipeline (image coming later).",
    },
    links: {
      github: "https://github.com/Rellebruhh/Similaire",
    },
  },
  {
    id: "server-anything-you-want",
    slug: "server-anything-you-want",
    title: "ServerAnythingYouWant",
    category: "project",
    year: "2026",
    role: "Creator & Systems Developer",
    status: "Early Development",
    featured: false,
    summary:
      "Turns existing Linux or Android devices into self-hosted home servers with interactive RAM allocation and encrypted remote access.",
    description: [
      "ServerAnythingYouWant (`sayw`) simplifies repurposing hardware you already own instead of renting cloud instances. It targets Debian 13 and Ubuntu 24.04+ on x86-64 and ARM64.",
      "A local browser dashboard (`sayw open`) visualizes device RAM so users can allocate memory sliders, pick a website folder or app, toggle servers on and off, and expose links over encrypted connections.",
    ],
    highlights: [
      "Built in Rust with `.deb` packaging via `packaging/build.sh` for x86-64 and ARM64.",
      "One-time local dashboard links with automatic 15-minute idle shutdown while servers keep running.",
      "Private-by-default server lifecycle with full CLI parity.",
    ],
    tags: ["Rust", "Systems", "Linux", "Self-Hosting", "Open Source"],
    coverImage: {
      // TODO: Drop a sayw dashboard screenshot at `public/images/projects/sayw.jpg`.
      src: null,
      alt: "ServerAnythingYouWant dashboard placeholder",
      placeholderHint: "/images/projects/sayw.jpg",
      caption: "sayw RAM allocation dashboard (image coming later).",
    },
    links: {
      github: "https://github.com/Rellebruhh/ServerAnythingYouWant",
    },
  },
  {
    id: "research-access-window",
    slug: "research-access-window-prototype",
    title: "Research Access Window Prototype",
    category: "project",
    year: "2026",
    role: "Builder · UP Diliman Speech 30",
    status: "Completed",
    featured: false,
    summary:
      "Self-contained offline web prototype illustrating a tiered health-dataset access window with catalog search, open CSV previews, and application workflows.",
    description: [
      "Created for a 7-minute persuasive speech in Speech 30 at UP Diliman to make an abstract public-data proposal concrete and interactive.",
      "Demonstrates three parts: a searchable public catalog, an open tier with instant sample CSV downloads, and an application tier for de-identified sensitive datasets with a fixed 10-working-day response commitment (sample data only; not affiliated with DOH, PhilHealth, or FDA).",
    ],
    highlights: [
      "Zero-dependency single HTML file running offline across desktop and Android browsers.",
      "Clearly scoped student concept prototype with explicit sample-data disclaimers.",
    ],
    tags: ["Web", "HTML", "UX Prototype", "Open Source"],
    coverImage: {
      // TODO: Drop a prototype screenshot at `public/images/projects/research-access-window.jpg`.
      src: null,
      alt: "Research Access Window prototype placeholder",
      placeholderHint: "/images/projects/research-access-window.jpg",
      caption: "Offline health-data portal mockup (image coming later).",
    },
    links: {
      github:
        "https://github.com/Rellebruhh/research-access-window-prototype",
    },
  },
  {
    id: "backend-assignment-1",
    slug: "minimal-backend-ai-api",
    title: "Minimal Backend AI API",
    category: "project",
    year: "2026",
    role: "Backend Track Intern",
    status: "Completed",
    featured: false,
    summary:
      "Zero-dependency Python HTTP service exposing `/system` and `/metrics` JSON endpoints for the Flyrank AI Internship Backend Engineering Track.",
    description: [
      "A lightweight server built directly on Python's standard library (`BaseHTTPRequestHandler`) to practice clean HTTP routing, request handling, and structured JSON telemetry without external web frameworks.",
    ],
    highlights: [
      "Serves `/system` service status and `/metrics` hardware metrics on port 8000.",
      "Runs cleanly with zero third-party packages.",
    ],
    tags: ["Python", "Systems", "Open Source"],
    coverImage: {
      src: null,
      alt: "Minimal Backend AI API placeholder",
      placeholderHint: "/images/projects/backend-api.jpg",
      caption: "Endpoint response snapshot (image coming later).",
    },
    links: {
      github: "https://github.com/Rellebruhh/backend-assignment-1",
    },
  },
  {
    id: "retracing-computers",
    slug: "retracing-computers",
    title: "Retracing Computers",
    category: "project",
    year: "Future",
    role: "Personal Side Project (Upcoming)",
    status: "Planned",
    featured: false,
    summary:
      "A future fun project revisiting milestones in computing history — a placeholder repo parked for a later throwback build.",
    description: [
      "Planned personal exploration tracing how computing architectures, hardware, and programming paradigms evolved over time. Not yet started — kept here as a creative bookmark.",
    ],
    highlights: [
      "Queued as a future fun side project.",
      "Repository created to hold notes and throwback experiments.",
    ],
    tags: ["Computing History", "Planned", "Open Source"],
    coverImage: {
      src: null,
      alt: "Retracing Computers future project placeholder",
      placeholderHint: "/images/projects/retracing-computers.jpg",
      caption: "Future computing-history throwback project.",
    },
    links: {
      github: "https://github.com/Rellebruhh/Retracing-Computers",
    },
  },
];

export const allProjectTags: string[] = Array.from(
  new Set(projects.flatMap((item) => item.tags)),
).sort((a, b) => a.localeCompare(b));
