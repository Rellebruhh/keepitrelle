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

export interface ImageSlot {
  src: string | null;
  alt: string;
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
    "I’m a freelance engineer and developer studying physics at UP Diliman. I build software and explore how to run AI models on smaller devices.",
  availability: {
    label: "Available for work",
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
  },
  bioParagraphs: [
    "I’m Jonrelle, a Freelance Engineer & Developer and BS Physics student at the University of the Philippines Diliman. My work ranges from web apps to sensors that run machine learning models.",
    "The question I keep coming back to is how much you can do with limited resources. That’s what draws me to smaller neural networks, parallel programming and the physics of complex systems.",
  ],
  disciplines: [
    {
      id: "ai-quantization",
      roman: "I",
      title: "AI Quantization",
      description:
        "How much memory can a model save before its predictions start to change? I study how lower precision affects accuracy on small devices.",
      focusAreas: ["Model Compression", "Edge Inference", "Calibration"],
    },
    {
      id: "parallel-computing",
      roman: "II",
      title: "Parallel Computing",
      description:
        "I write C++, Rust and Python to explore which parts of a program can run at the same time and where the hardware starts to limit performance.",
      focusAreas: ["Concurrency", "Systems in Rust", "Compute Efficiency"],
    },
    {
      id: "statistical-mechanics",
      roman: "III",
      title: "Statistical Mechanics",
      description:
        "I’m interested in how the interactions of many small parts give rise to patterns we can measure across a whole system.",
      focusAreas: [
        "Stochastic Systems",
        "Mathematical Modeling",
        "Physics × ML",
      ],
    },
  ],
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Rellebruhh",
      href: "https://github.com/Rellebruhh",
      description:
        "Open-source repositories, edge AI builds, and systems experiments.",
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
  footerNote: "Physics, software and the things I build in between.",
};
