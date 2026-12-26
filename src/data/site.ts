// TODO: Replace all placeholder strings, links, metrics, and image paths below
// with your real profile details. Drop actual photos into `public/images/` and
// set each `src` from `null` to its public path (for example, "/images/profile/portrait.jpg").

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
  platform: "github" | "linkedin" | "scholar" | "email" | "x";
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
  // TODO: Replace with your current title, degree focus, or engineering role.
  role: "AI Engineer & Applied Researcher [Placeholder]",
  headlinePrefix: "From the",
  headlineAccent: "embers.",
  // TODO: Replace with a single concise sentence summarizing what you build or study.
  tagline:
    "Engineering resilient software systems and disciplined machine learning research — shaped patiently from rough prototypes into dependable work.",
  availability: {
    // TODO: Update your current recruiting, collaboration, or research availability.
    label: "Open to opportunities",
    active: true,
  },
  // TODO: Replace with your city/region (or "Remote / City, Country").
  location: "City, Country [Placeholder]",
  // TODO: Replace with your real public contact email address.
  email: "hello@example.com",
  // TODO: Place your CV PDF at `public/resume.pdf` and change this value to "/resume.pdf".
  resumeUrl: null,
  portrait: {
    // TODO: Add your portrait photo at `public/images/profile/portrait.jpg` and set `src` to "/images/profile/portrait.jpg".
    src: null,
    alt: "Portrait placeholder for Jonrelle Gabrinao",
    placeholderHint: "/images/profile/portrait.jpg",
  },
  // TODO: Replace with 2 concise paragraphs describing your background, interests, and approach.
  bioParagraphs: [
    "Placeholder biography paragraph: outline your academic training, core engineering craft, and the technical questions that pull your work forward. Keep the opening focused on what you build and the problems you care about solving well.",
    "Placeholder philosophy paragraph: summarize how you bridge rigorous experimentation with practical software delivery — from reproducible evaluations and clean interfaces to systems that stay calm under real-world load.",
  ],
  // TODO: Replace with real, verifiable numbers (e.g., shipped projects, publications, years of study/experience).
  quickStats: [
    {
      label: "Focus Areas",
      value: "03",
      detail: "ML, systems & applied research",
    },
    {
      label: "Template Works",
      value: "06",
      detail: "Projects & research placeholders",
    },
    {
      label: "Experience",
      value: "X+ yrs",
      detail: "Replace with real tenure",
    },
    {
      label: "Publications",
      value: "0X",
      detail: "Papers, preprints, or theses",
    },
  ],
  // TODO: Tailor these three core disciplines to match your actual strengths and focus areas.
  disciplines: [
    {
      id: "ai-ml",
      roman: "I",
      title: "AI & Machine Learning",
      description:
        "Placeholder description for modeling, representation learning, evaluation harnesses, and translating research papers into reproducible training and inference pipelines.",
      focusAreas: ["Model Evaluation", "Applied NLP", "PyTorch Pipelines"],
    },
    {
      id: "systems-engineering",
      roman: "II",
      title: "Systems & Engineering",
      description:
        "Placeholder description for full-stack architecture, typed APIs, dependable data workflows, and restrained interfaces engineered for clarity and longevity.",
      focusAreas: ["TypeScript & Next.js", "Distributed APIs", "Observability"],
    },
    {
      id: "applied-research",
      roman: "III",
      title: "Applied Research",
      description:
        "Placeholder description for structured literature synthesis, benchmark design, error analysis, and technical writing grounded in measurable evidence.",
      focusAreas: ["Benchmark Design", "Ablation Studies", "Technical Writing"],
    },
  ],
  // TODO: Replace every handle, href, and description below with your real profiles.
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      handle: "@your-github-handle",
      href: "https://github.com/your-github-handle",
      description: "Code repositories, experiments, and open-source tools. (Placeholder URL)",
      platform: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/your-linkedin-handle",
      href: "https://www.linkedin.com/in/your-linkedin-handle",
      description: "Career history, academic background, and professional messages. (Placeholder URL)",
      platform: "linkedin",
    },
    {
      id: "scholar",
      label: "Google Scholar",
      handle: "Scholar Profile",
      href: "https://scholar.google.com/citations?user=PLACEHOLDER",
      description: "Publications, preprints, and citation index. (Placeholder URL)",
      platform: "scholar",
    },
    {
      id: "email",
      label: "Email",
      handle: "hello@example.com",
      href: "mailto:hello@example.com",
      description: "Direct correspondence for research, roles, or collaboration. (Placeholder email)",
      platform: "email",
    },
  ],
  navItems: [
    { label: "Home", href: "/", shortLabel: "Home" },
    { label: "Projects & Research", href: "/projects", shortLabel: "Projects" },
    { label: "Experience", href: "/experience", shortLabel: "Experience" },
    { label: "Contact", href: "/contact", shortLabel: "Contact" },
  ],
  // TODO: Customize or shorten this quiet colophon note displayed in the site footer.
  footerNote:
    "Structured portfolio archive — quiet craftsmanship across engineering builds and applied research.",
};
