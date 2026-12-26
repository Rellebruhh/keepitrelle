// TODO: Replace all placeholder roles, institutions, credentials, metrics, and
// image paths with your real academic and career history. Drop photos into
// `public/images/experience/` and `public/images/education/` and update `src`.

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
    id: "role-01",
    // TODO: Replace with your most recent role, organization, dates, and location.
    role: "Research / Software Engineer [Placeholder]",
    organization: "Organization or Research Lab Name",
    type: "Full-Time",
    period: "YYYY — Present",
    location: "City, Country [Placeholder]",
    summary:
      "Placeholder role summary: outline the team's mission, the systems or studies you owned, and the measurable outcomes delivered during this tenure.",
    highlights: [
      "Placeholder impact: designed and shipped [system/pipeline] serving [users/experiments].",
      "Placeholder impact: improved benchmark accuracy, latency, or reliability by X%.",
      "Placeholder collaboration: documented experiments and mentored [N] teammates or peers.",
    ],
    stack: ["Python", "PyTorch", "TypeScript", "PostgreSQL"],
    media: {
      // TODO: Add a team, lab, or workspace photo at `public/images/experience/role-01.jpg`.
      src: null,
      alt: "Workspace or team photo placeholder for role 01",
      placeholderHint: "/images/experience/role-01.jpg",
      caption: "Optional lab, office, or project demo snapshot (placeholder).",
    },
  },
  {
    id: "role-02",
    // TODO: Replace with a prior internship, assistantship, or engineering role.
    role: "Machine Learning Intern [Placeholder]",
    organization: "Company or Institute Name",
    type: "Internship",
    period: "Month YYYY — Month YYYY",
    location: "Remote / City, Country",
    summary:
      "Placeholder internship summary: describe the scoped technical problem you tackled over the term and how your prototype transitioned into review or production.",
    highlights: [
      "Placeholder impact: built an automated evaluation workflow replacing manual checks.",
      "Placeholder impact: profiled inference bottlenecks and reduced memory footprint by X%.",
      "Placeholder deliverable: presented findings to engineering and research leads.",
    ],
    stack: ["Python", "Next.js", "Docker", "GitHub Actions"],
    media: {
      // TODO: Add an internship or presentation photo at `public/images/experience/role-02.jpg`.
      src: null,
      alt: "Presentation or team photo placeholder for role 02",
      placeholderHint: "/images/experience/role-02.jpg",
      caption: "Optional internship presentation or summit photo (placeholder).",
    },
  },
  {
    id: "role-03",
    // TODO: Replace with a teaching assistantship, student researcher role, or freelance project.
    role: "Teaching or Lab Assistant [Placeholder]",
    organization: "University Department Name",
    type: "Part-Time",
    period: "YYYY — YYYY",
    location: "Campus / City, Country",
    summary:
      "Placeholder summary: highlight mentoring, grading rubrics, lab sessions led, or technical infrastructure maintained for peers and coursework.",
    highlights: [
      "Placeholder impact: supported [N] students across weekly lab sessions and office hours.",
      "Placeholder impact: authored reproducible starter notebooks and testing guides.",
    ],
    stack: ["Python", "SQL", "Linux", "LaTeX"],
    // TODO: Uncomment and drop a photo at `public/images/experience/role-03.jpg` if you want media here too.
    // media: {
    //   src: null,
    //   alt: "Lab session photo placeholder for role 03",
    //   placeholderHint: "/images/experience/role-03.jpg",
    //   caption: "Optional lab or seminar photo.",
    // },
  },
];

export const education: EducationItem[] = [
  {
    id: "edu-01",
    // TODO: Replace with your primary university, degree, field, dates, honors, and coursework.
    institution: "University Name [Placeholder]",
    degree: "Bachelor / Master of Science",
    field: "Computer Science [Placeholder]",
    period: "YYYY — YYYY",
    location: "City, Country [Placeholder]",
    honors: "Honors / GPA Placeholder",
    summary:
      "Placeholder academic summary: highlight your specialization, capstone or thesis direction, research laboratories joined, and key communities or student leadership roles.",
    thesisTitle:
      "Placeholder Thesis or Capstone Title — replace with your actual research title.",
    coursework: [
      "Machine Learning",
      "Algorithms & Complexity",
      "Operating Systems",
      "Distributed Systems",
      "Statistical Inference",
      "Database Systems",
    ],
    media: {
      // TODO: Add your campus, library, or graduation photo at `public/images/education/university-campus.jpg`.
      src: null,
      alt: "Campus or graduation photo placeholder for primary university",
      placeholderHint: "/images/education/university-campus.jpg",
      caption: "Campus, department building, or graduation portrait (placeholder).",
    },
    featured: true,
  },
  {
    id: "edu-02",
    // TODO: Replace with a second degree, exchange program, fellowship, or earlier academic milestone.
    institution: "Prior Institution or Exchange Program [Placeholder]",
    degree: "Program / Diploma",
    field: "Academic Track [Placeholder]",
    period: "YYYY — YYYY",
    location: "City, Country [Placeholder]",
    honors: "Distinction Placeholder",
    summary:
      "Placeholder summary: describe foundational coursework, exchange studies, or specialized training that complemented your primary degree.",
    coursework: [
      "Linear Algebra",
      "Probability & Statistics",
      "Data Structures",
      "Computer Architecture",
    ],
    media: {
      // TODO: Add an academic milestone photo at `public/images/education/academic-milestone.jpg`.
      src: null,
      alt: "Academic milestone photo placeholder",
      placeholderHint: "/images/education/academic-milestone.jpg",
      caption: "Exchange term, cohort, or academic milestone photo (placeholder).",
    },
    featured: false,
  },
];

// TODO: Replace with real awards, certifications, publications, or grants.
export const recognitions: RecognitionItem[] = [
  {
    id: "rec-01",
    title: "Academic Honor or Fellowship [Placeholder]",
    issuer: "University or Foundation Name",
    year: "2026",
    kind: "Honor",
    description:
      "Placeholder description noting selection criteria, cohort size, or academic achievement recognized.",
  },
  {
    id: "rec-02",
    title: "Conference Paper or Preprint [Placeholder]",
    issuer: "Workshop / Journal Venue",
    year: "2025",
    kind: "Publication",
    description:
      "Placeholder description summarizing paper contribution and co-authorship status.",
  },
  {
    id: "rec-03",
    title: "Technical Certification [Placeholder]",
    issuer: "Issuing Organization",
    year: "2025",
    kind: "Certification",
    description:
      "Placeholder description referencing domain covered (e.g., cloud architecture, ML systems, or security).",
  },
  {
    id: "rec-04",
    title: "Research or Travel Grant [Placeholder]",
    issuer: "Department or Sponsor Name",
    year: "2024",
    kind: "Grant",
    description:
      "Placeholder description outlining compute credits, conference attendance, or project funding awarded.",
  },
];

// TODO: Customize these 4 groups to reflect the languages, frameworks, and tools you use daily.
export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Python", "TypeScript", "SQL", "C / C++", "Bash", "LaTeX"],
  },
  {
    id: "ai-research",
    category: "AI & Research",
    items: [
      "PyTorch",
      "scikit-learn",
      "Hugging Face",
      "NumPy / pandas",
      "Experiment Tracking",
      "Benchmarking",
    ],
  },
  {
    id: "systems-web",
    category: "Systems & Web",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "FastAPI",
      "Tailwind CSS",
      "REST / JSON APIs",
    ],
  },
  {
    id: "data-tooling",
    category: "Data & Tooling",
    items: [
      "PostgreSQL",
      "Docker",
      "Git & GitHub Actions",
      "Linux",
      "Vercel",
      "Observability",
    ],
  },
];

// TODO: Replace with hackathons, contests, and community competitions you joined.
// Kept intentionally understated on /experience (never spotlighted on Home or hero).
export const competitions: CompetitionItem[] = [
  {
    id: "comp-01",
    event: "National Hackathon or Innovation Challenge [Placeholder]",
    organizer: "Organizer / Host Organization",
    year: "2026",
    track: "Applied AI / Systems",
    outcome: "Finalist",
    note: "Brief optional context: team role, prototype built, or problem statement tackled over the event window.",
  },
  {
    id: "comp-02",
    event: "University Programming or Data Contest [Placeholder]",
    organizer: "Department / Student Chapter",
    year: "2025",
    track: "Algorithms / ML",
    outcome: "Participant",
    note: "Optional 1-line note on team setup, dataset, or key takeaway.",
  },
  {
    id: "comp-03",
    event: "Robotics or Hardware Build Challenge [Placeholder]",
    organizer: "Organizer Name",
    year: "2025",
    track: "Embedded / Robotics",
    outcome: "Shortlisted",
    note: "Optional note covering sensor integration, control loop, or team contribution.",
  },
  {
    id: "comp-04",
    event: "Open Engineering or Pitch Event [Placeholder]",
    organizer: "Community / Cohort Name",
    year: "2024",
    track: "Prototype Demo",
    outcome: "Participant",
  },
];
