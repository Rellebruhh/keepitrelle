// TODO: Confirm exact dates, add personal photos into `public/images/experience/`
// and `public/images/education/`, and replace `src: null` when your images are ready.

export interface MediaSlot {
  src: string | null;
  alt: string;
  placeholderHint: string;
  caption?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  media?: MediaSlot;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  honors?: string;
  summary: string;
  thesisTitle?: string;
  coursework: string[];
  media: MediaSlot;
  featured?: boolean;
}

export interface RecognitionItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  kind: "Honor" | "Certification" | "Publication" | "Grant";
  description: string;
}

export interface StackGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CompetitionItem {
  id: string;
  event: string;
  organizer: string;
  year: string;
  track?: string;
  outcome?: string;
  note?: string;
  link?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "nyha-robotics",
    // TODO: Confirm exact start/end months and add concrete impact bullets from your CV.
    role: "AI & Automation Intern (Former)",
    organization: "NYHA Robotics",
    type: "Internship",
    period: "Dates TBD",
    location: "Philippines",
    summary:
      "Worked across AI and automation workflows supporting NYHA Robotics — add specific deliverables and metrics here once your CV details are finalized.",
    highlights: [
      "TODO: Add 2–3 concise bullets summarizing systems, pipelines, or automations shipped during your internship.",
    ],
    stack: ["Python", "AI & Automation", "Docker", "n8n"],
    media: {
      // TODO: Drop a photo at `public/images/experience/nyha-robotics.jpg`.
      src: null,
      alt: "NYHA Robotics internship photo placeholder",
      placeholderHint: "/images/experience/nyha-robotics.jpg",
      caption: "Optional team, workshop, or robotics lab photo.",
    },
  },
  {
    id: "flyrank-backend",
    // TODO: Confirm exact track dates/status from your Flyrank AI Internship assignment.
    role: "Backend AI Engineering Track",
    organization: "Flyrank AI",
    type: "Internship Track",
    period: "2026",
    location: "Remote",
    summary:
      "Built minimal Python HTTP API services exposing system status and hardware metrics endpoints as part of the Backend AI Engineering track.",
    highlights: [
      "Implemented `/system` and `/metrics` JSON endpoints using Python's standard library (`BaseHTTPRequestHandler`).",
    ],
    stack: ["Python", "HTTP APIs", "Backend Engineering"],
  },
];

export const education: EducationItem[] = [
  {
    id: "up-diliman",
    // TODO: Add your exact entry year, expected graduation year, honors, and coursework.
    institution: "University of the Philippines Diliman",
    degree: "Bachelor of Science",
    field: "Physics",
    period: "Present",
    location: "Quezon City, Philippines",
    summary:
      "Undergraduate physics training grounding current interests in statistical mechanics, parallel computing, and AI quantization.",
    coursework: [
      "Statistical Mechanics",
      "Mathematical Physics",
      "Computational Physics",
      "Linear Algebra",
    ],
    media: {
      // TODO: Drop a campus photo at `public/images/education/up-diliman.jpg`.
      src: null,
      alt: "University of the Philippines Diliman campus photo placeholder",
      placeholderHint: "/images/education/up-diliman.jpg",
      caption: "Campus or National Institute of Physics photo (add later).",
    },
    featured: true,
  },
  {
    id: "taguig-science-hs",
    // TODO: Confirm exact SHS years and any honors/awards you want listed.
    institution: "Taguig Science High School",
    degree: "Senior High School Diploma",
    field: "STEM Strand",
    period: "Graduated 2026",
    location: "Taguig City, Philippines",
    summary:
      "Completed quantitative, computational, and robotics research spanning edge AI drowsiness detection, mathematical hemodynamic modeling, and multi-energy cold-chain transport.",
    thesisTitle:
      "EyeDriveSafe: Transfer Learning-Based Facial Behavioral Analysis for Driver Drowsiness Detection",
    coursework: [
      "Quantitative Research",
      "Robotics & Embedded Systems",
      "Calculus & Statistics",
      "Physics & Chemistry",
    ],
    media: {
      // TODO: Drop a school/graduation photo at `public/images/education/taguig-science-hs.jpg`.
      src: null,
      alt: "Taguig Science High School milestone photo placeholder",
      placeholderHint: "/images/education/taguig-science-hs.jpg",
      caption: "Graduation, research defense, or campus photo (add later).",
    },
    featured: false,
  },
];

export const recognitions: RecognitionItem[] = [
  {
    id: "rec-eyedrivesafe-doi",
    title: "EyeDriveSafe (Zenodo Record)",
    issuer: "Zenodo · Taguig Science High School",
    year: "2026",
    kind: "Publication",
    description:
      "Archived quantitative research paper, MobileNetV2 Edge Impulse model, and IoT drowsiness detection codebase (DOI: 10.5281/zenodo.20680096).",
  },
  {
    id: "rec-vsd-rstf",
    title: "VSD Hemodynamic Load (HL) Score Modelling",
    issuer: "Regional Science and Technology Fair 2025 (MCSI – DO15)",
    year: "2025",
    kind: "Publication",
    description:
      "Individual mathematical modeling study integrating positional risk, relative anatomical size, and volume load for Ventricular Septal Defect stratification.",
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Python", "C", "C++", "Rust", "JavaScript", "TypeScript", "HTML5"],
  },
  {
    id: "ai-data",
    category: "AI & Research",
    items: [
      "AI Quantization",
      "PyTorch",
      "Edge Impulse",
      "MobileNetV2",
      "ResNet-18",
      "Pandas",
      "Google Colab",
    ],
  },
  {
    id: "systems-edge",
    category: "Systems & Edge",
    items: [
      "Parallel Computing",
      "Arduino Uno Q",
      "ESP32",
      "Flask & Socket.IO",
      "MQTT / IoT Cloud",
      "Linux / Ubuntu",
    ],
  },
  {
    id: "tooling-web",
    category: "Tooling & Web",
    items: ["Next.js", "Tailwind CSS", "Docker", "n8n", "Git & GitHub", "Vercel"],
  },
];

// Competitions and hackathons kept intentionally understated at /experience#competitions
// (never spotlighted on Home or hero).
export const competitions: CompetitionItem[] = [
  {
    id: "pjdsc-2026",
    event: "Philippine Junior Data Science Challenge 2026",
    organizer: "PJDSC",
    year: "2026",
    track: "SureCure — Counterfeit Medicine Screening",
    outcome: "Top 10 National Finalist",
    note: "Served as ML Lead on SureCure: an Android screening tool for 20 common Philippine OTC medicines and vitamins using a fine-tuned ResNet-18, conformally calibrated Mahalanobis guard, OCR, and FDA Philippines verification.",
    link: "https://github.com/Rellebruhh/SureCure",
  },
  {
    id: "brainiac-vox",
    event: "BRAINIAC: Clash of the Sci-Tech Champs",
    organizer: "Robotics · Advanced Level Category",
    year: "2026",
    track: "VOX — Medical Transport Box",
    outcome: "Final Paper Presented",
    note: "Co-developed VOX, a multi-energy (AC, battery, solar) thermoelectric medical transport box with ESP32 real-time monitoring and integrity indicators.",
    link: "/papers/vox-medical-transport-box.pdf",
  },
  {
    id: "rstf-2025",
    event: "Regional Science and Technology Fair 2025",
    organizer: "MCSI – DO15",
    year: "2025",
    track: "Mathematical & Computational Sciences",
    outcome: "Presented Study",
    note: "Presented the Hemodynamic Load (HL) score mathematical modeling study for Ventricular Septal Defect stratification.",
    link: "/papers/vsd-hemodynamic-load-math-paper.pdf",
  },
];
