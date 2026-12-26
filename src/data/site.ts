// TODO: Replace remaining placeholder fields (email, resumeUrl, and exact years/dates)
// with your preferred public details. Drop additional photos into `public/images/`
// and set each `src` from `null` to its public path.

export interface NavItem {
  label: string;
  href: "/" | "/projects" | "/experience" | "/contact";
  shortLabel: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  description: string;
  platform:
    | "github"
    | "linkedin"
    | "facebook"
    | "youtube"
    | "instagram"
    | "scholar"
    | "email"
    | "x";
}

export interface Discipline {
  id: string;
  roman: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export interface QuickStat {
  label: string;
  value: string;
  detail: string;
}

export interface ImageSlot {
  src: string | null;
  alt: string;
  placeholderHint: string;
  caption?: string;
}

export interface SiteConfig {
  name: string;
  shortBrand: string;
  role: string;
  headlinePrefix: "From the";
  headlineAccent: "embers.";
  tagline: string;
  availability: {
    label: string;
    active: boolean;
  };
  location: string;
  email: string;
  secondaryEmail?: string;
  resumeUrl: string | null;
  portrait: ImageSlot;
  bioParagraphs: string[];
  quickStats: QuickStat[];
  disciplines: Discipline[];
  socialLinks: SocialLink[];
  navItems: NavItem[];
  footerNote: string;
}

export const siteConfig: SiteConfig = {
  name: "Jonrelle Gabrinao",
  shortBrand: "JG",
  role: "Freelance Engineer & Developer · AI/ML Researcher · BS Physics",
  headlinePrefix: "From the",
  headlineAccent: "embers.",
  tagline:
    "Freelancing engineer and developer studying BS Physics at UP Diliman — exploring AI quantization, parallel programming, and statistical mechanics while shipping resilient systems.",
  availability: {
    label: "Open for freelance & collabs",
    active: true,
  },
  location: "Philippines",
  email: "jmgabrinao78@gmail.com",
  secondaryEmail: "jbgabrinao@up.edu.ph",
  // TODO: Upload a redacted public CV PDF (without home address or reference phone numbers)
  // to `public/resume.pdf` and set this value to "/resume.pdf".
  resumeUrl: null,
  portrait: {
    src: "/images/profile/portrait.jpg",
    alt: "Portrait of Jonrelle Gabrinao",
    placeholderHint: "/images/profile/portrait.jpg",
  },
  bioParagraphs: [
    "I'm Jonrelle Gabrinao, a freelancing engineer and developer, BS Physics student at the University of the Philippines Diliman, Fellow at the UP Data Science Society, Academic Affairs Member of the UP Physics Association, and AI & Automation intern / Learning Development Mentee at NYHA Robotics by Sentience Solutions Inc.",
    "Right now my curiosity pulls toward three connected threads: compressing neural networks without losing rigor, writing parallel code that respects hardware, and grounding intuition in statistical mechanics — shipping open-source and client work along the way.",
  ],
  quickStats: [
    {
      label: "Research Papers",
      value: "05",
      detail: "Readable PDFs attached on /projects",
    },
    {
      label: "Ongoing Research",
      value: "01",
      detail: "ShrinkItDown (in progress)",
    },
    {
      label: "Open-Source Repos",
      value: "05",
      detail: "ML, Rust, edge AI & web builds",
    },
    {
      label: "Fields of Interest",
      value: "03",
      detail: "Quantization, parallel & stat mech",
    },
  ],
  disciplines: [
    {
      id: "ai-quantization",
      roman: "I",
      title: "AI Quantization",
      description:
        "Investigating lower-precision representations, compression trade-offs, and efficient edge deployment so capable models run cleanly under tight memory and compute budgets.",
      focusAreas: ["Model Compression", "Edge Inference", "Calibration"],
    },
    {
      id: "parallel-computing",
      roman: "II",
      title: "Parallel Programming & Computing",
      description:
        "Thinking close to hardware across concurrency, throughput, and systems-level performance — building tools in Rust, Python, and C/C++ that stay fast and predictable.",
      focusAreas: ["Concurrency", "Systems in Rust", "Compute Efficiency"],
    },
    {
      id: "statistical-mechanics",
      roman: "III",
      title: "Statistical Mechanics",
      description:
        "Drawing from BS Physics foundations to study energy landscapes, emergent behavior, probabilistic modeling, and the mathematical structure behind complex systems.",
      focusAreas: ["Stochastic Systems", "Mathematical Modeling", "Physics × ML"],
    },
  ],
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Rellebruhh",
      href: "https://github.com/Rellebruhh",
      description: "Open-source repositories, edge AI builds, and systems experiments.",
      platform: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/jonrelle-gabrinao",
      href: "https://www.linkedin.com/in/jonrelle-gabrinao-44b74932b/",
      description: "Academic background, roles, and professional messages.",
      platform: "linkedin",
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "ezrabruhh",
      href: "https://www.facebook.com/ezrabruhh",
      description: "Updates, projects, and direct messages.",
      platform: "facebook",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "@kaizerrr23",
      href: "https://www.youtube.com/@kaizerrr23",
      description: "Demos, builds, and occasional video notes.",
      platform: "youtube",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@relle.exe",
      href: "https://www.instagram.com/relle.exe",
      description: "Snapshots and behind-the-scenes work.",
      platform: "instagram",
    },
  ],
  navItems: [
    { label: "Home", href: "/", shortLabel: "Home" },
    { label: "Projects & Research", href: "/projects", shortLabel: "Projects" },
    { label: "Experience", href: "/experience", shortLabel: "Experience" },
    { label: "Contact", href: "/contact", shortLabel: "Contact" },
  ],
  footerNote:
    "Personal archive of research papers, open-source builds, and quiet experiments — shaped from the embers.",
};
