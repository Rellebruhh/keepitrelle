// Verified from your attached LinkedIn Profile.pdf, resume PDF, GitHub profile,
// and research papers. Drop photos into `public/images/experience/` and
// `public/images/education/` and replace `src: null` when ready.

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

export interface SeminarItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
}

export interface CertificationGroup {
  id: string;
  label: string;
  items: CertificationEntry[];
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
    id: "freelance-engineer",
    role: "Freelance Engineer & Developer",
    organization: "Independent",
    type: "Freelance",
    period: "Present",
    location: "Remote / Philippines",
    summary:
      "Designing and building software systems, AI/ML workflows, full-stack web apps, and embedded/edge prototypes for clients and collaborative projects.",
    highlights: [
      "Available for scoped engineering, ML/AI workflow automation, and rapid prototype builds.",
      "End-to-end delivery spanning Python, Rust, C/C++, TypeScript/Next.js, and hardware-connected systems.",
    ],
    stack: ["Python", "Rust", "C / C++", "TypeScript", "Next.js", "n8n"],
  },
  {
    id: "up-dss",
    role: "Fellow",
    organization: "UP Data Science Society",
    type: "Organization",
    period: "Dec 2026 — Present",
    location: "UP Diliman, Quezon City",
    summary:
      "Fellow at the UP Data Science Society, contributing to collaborative learning and applied data science and machine learning initiatives.",
    highlights: [
      "Active fellow engaging with data science, machine learning, and statistical modeling projects at UP Diliman.",
    ],
    stack: ["Python", "Machine Learning", "Pandas", "Data Science"],
  },
  {
    id: "up-physa",
    role: "Academic Affairs Member",
    organization: "UP Physics Association",
    type: "Organization",
    period: "Nov 2026 — Present",
    location: "UP Diliman, Quezon City",
    summary:
      "Member of the Academic Affairs committee at the UP Physics Association, supporting academic initiatives and peer learning for physics students.",
    highlights: [
      "Supporting academic programs and collaborative study initiatives within the UP Diliman physics community.",
    ],
    stack: ["Physics", "Academic Affairs", "Mathematical Modeling"],
  },
  {
    id: "nyha-robotics",
    role: "Learning Development Mentee · AI & Automation Intern",
    organization: "NYHA Robotics by Sentience Solutions Inc.",
    type: "Internship",
    period: "Mar 2026 — Present",
    location: "Philippines",
    summary:
      "Part of NYHA's initiatives to build democratized robotics education in the Philippines, working across learning development, robotics, and AI/automation workflows.",
    highlights: [
      "Supporting accessible robotics education initiatives and hands-on learning content.",
      "Building AI and automation workflows following earlier participation in the NYHA Robotics 3-Day Learning Program (2023).",
    ],
    stack: ["Python", "AI & Automation", "Robotics", "Arduino", "ROS2", "n8n"],
    media: {
      // TODO: Drop a photo at `public/images/experience/nyha-robotics.jpg`.
      src: null,
      alt: "NYHA Robotics photo placeholder",
      placeholderHint: "/images/experience/nyha-robotics.jpg",
      caption: "Optional team, workshop, or robotics lab photo.",
    },
  },
  {
    id: "flyrank-backend",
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
  {
    id: "tagpaw-ph",
    role: "Chief Executive Officer",
    organization: "TagPaw PH",
    type: "Leadership",
    period: "Aug 2025 — May 2026",
    location: "Taguig, Metro Manila, Philippines",
    summary:
      "Led TagPaw PH, a student-founded venture developing NFC pet tags — overseeing product systems, services, innovation, and team execution.",
    highlights: [
      "Placed Top 10 National Finalist in the JA Philippines Business Skills Pass.",
      "Focused on customer safety, reliable product delivery, and building a collaborative team culture.",
    ],
    stack: ["Product Leadership", "NFC Hardware", "Operations"],
  },
  {
    id: "yipa-club",
    role: "Secretary · Former Grade 11 Representative",
    organization: "Youth Intellectual Property Advocates Club (YIPA)",
    type: "Organization",
    period: "2024 — 2026",
    location: "Taguig Science High School",
    summary:
      "Served as Grade 11 Representative (2024–2025) and Secretary (2025–2026) for Taguig Science High School's intellectual property advocacy club.",
    highlights: [
      "Coordinated documentation and club operations for student IP awareness and the YIPA Research Convention 2025.",
    ],
    stack: ["Leadership", "Documentation", "Research Advocacy"],
  },
  {
    id: "ja-philippines",
    role: "Student Trainee",
    organization: "JA Philippines, Inc.",
    type: "Program",
    period: "Sep 2024 — May 2026",
    location: "Taguig, Metro Manila, Philippines",
    summary:
      "Completed nearly two years of entrepreneurship, business skills, and applied leadership training through JA Philippines programs.",
    highlights: [
      "Completed the Business Skills Pass Program (2024–2025) and led TagPaw PH through Company of the Year 2025.",
    ],
    stack: ["Entrepreneurship", "Business Strategy", "Leadership"],
  },
];

export const education: EducationItem[] = [
  {
    id: "up-diliman",
    institution: "University of the Philippines Diliman",
    degree: "Bachelor of Science",
    field: "Physics",
    period: "May 2026 — Jun 2030 (Expected)",
    location: "Quezon City, Philippines",
    summary:
      "Undergraduate physics training grounding current interests in statistical mechanics, parallel computing, and AI quantization. Active in the UP Data Science Society and UP Physics Association.",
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
    id: "taguig-science-hs-shs",
    institution: "Taguig Science High School",
    degree: "Senior High School Diploma",
    field: "Science, Technology, Engineering, and Mathematics (STEM)",
    period: "2024 — Mar 2026",
    location: "Taguig City, Philippines",
    honors: "With High Honors · Best in Research Award",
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
      // TODO: Drop a graduation/SHS photo at `public/images/education/taguig-science-hs.jpg`.
      src: null,
      alt: "Taguig Science High School milestone photo placeholder",
      placeholderHint: "/images/education/taguig-science-hs.jpg",
      caption: "Graduation, research defense, or campus photo (add later).",
    },
    featured: false,
  },
  {
    id: "taguig-science-hs-jhs",
    institution: "Taguig Science High School",
    degree: "Junior High School",
    field: "Science High School Curriculum",
    period: "Oct 2020 — 2024",
    location: "Taguig City, Philippines",
    honors: "With Honors · Best in TVL–ICT · Leadership Awardee",
    summary:
      "Built early foundations in ICT, mathematics, science research, and student club leadership, alongside community and national programs.",
    coursework: [
      "Technical-Vocational — ICT",
      "Research & Statistics",
      "Mathematics",
      "Natural Sciences",
    ],
    media: {
      src: null,
      alt: "Taguig Science High School Junior High milestone photo placeholder",
      placeholderHint: "/images/education/taguig-science-hs-jhs.jpg",
      caption: "Junior High milestone photo (optional).",
    },
    featured: false,
  },
];

export const recognitions: RecognitionItem[] = [
  {
    id: "rec-ust-tuklas-2026",
    title: "Best STM Research Award — TUKLAS 2026",
    issuer: "University of Santo Tomas — SHS Research Congress",
    year: "2026",
    kind: "Honor",
    description:
      "Awarded Best Science, Technology, and Mathematics Research for EyeDriveSafe; also recognized with the Best in Research Award at Taguig Science High School.",
  },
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
  {
    id: "rec-academic-honors",
    title: "Academic Honors & Leadership Awards",
    issuer: "Taguig Science High School",
    year: "2020 — 2025",
    kind: "Honor",
    description:
      "With High Honors (2024–2025), With Honors (2020–2024), Outstanding Performance in TVL–ICT ('23–'24), and Leadership Award ('23–'24).",
  },
];

export const certificationGroups: CertificationGroup[] = [
  {
    id: "ai-systems-quant",
    label: "AI Systems & Quantization",
    items: [
      {
        id: "cert-amd-quant",
        title: "AMD AI Academy: Introduction to Quantization",
        issuer: "AMD",
        issued: "Jun 2026",
        credentialId: "31042",
      },
      {
        id: "cert-jax-llm",
        title: "Build and Train an LLM with JAX",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "4e550b66-0c87-457a-8a19-eca6c2aaa526",
      },
      {
        id: "cert-claude-code-101",
        title: "Claude Code 101",
        issuer: "Anthropic",
        issued: "Jul 2026",
        credentialId: "ethjt2cczuo9-1783523607",
      },
    ],
  },
  {
    id: "stanford-ml",
    label: "Machine Learning — Stanford Online",
    items: [
      {
        id: "cert-ml-spec",
        title: "Machine Learning Specialization",
        issuer: "Stanford Online",
        issued: "Jul 2026",
        credentialId: "34b359e3-1aef-45bb-b912-13da79208798",
      },
      {
        id: "cert-supervised-ml",
        title: "Supervised Machine Learning: Regression and Classification",
        issuer: "Stanford Online",
        issued: "Jul 2026",
        credentialId: "9cebe0a5-546f-43fb-9a53-816293365c30",
      },
      {
        id: "cert-advanced-algos",
        title: "Advanced Learning Algorithms",
        issuer: "Stanford Online",
        issued: "Jul 2026",
        credentialId: "a2987c0a-3102-45d7-8efb-1daef56b0c9b",
      },
      {
        id: "cert-unsupervised-rl",
        title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
        issuer: "Stanford Online",
        issued: "Jul 2026",
        credentialId: "5d72b040-02c6-42e6-b34c-1a3831707470",
      },
    ],
  },
  {
    id: "math-python",
    label: "Mathematics & Python — DeepLearning.AI / Kaggle",
    items: [
      {
        id: "cert-math-ml-spec",
        title: "Mathematics for Machine Learning and Data Science",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "7a7dd3e6-d055-416f-ba11-d165e27753d0",
      },
      {
        id: "cert-linear-algebra",
        title: "Linear Algebra for Machine Learning and Data Science",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "2c7bbedc-fdde-44a6-9abe-93a59547fd09",
      },
      {
        id: "cert-calculus-ml",
        title: "Calculus for Machine Learning and Data Science",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "c87b4330-a096-4ed9-914a-1390cb12d210",
      },
      {
        id: "cert-prob-stats-ml",
        title: "Probability & Statistics for Machine Learning & Data Science",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "0c549f6b-7517-4281-80e1-cd1e5c9236c8",
      },
      {
        id: "cert-ai-python",
        title: "AI Python for Beginners",
        issuer: "DeepLearning.AI",
        issued: "Jul 2026",
        credentialId: "e9195bf4-a35c-4636-abde-5a90fe5b1fea",
      },
      {
        id: "cert-kaggle-python",
        title: "Kaggle Python",
        issuer: "Kaggle",
        issued: "Jul 2026",
      },
    ],
  },
  {
    id: "n8n-automation",
    label: "Workflow Automation — n8n",
    items: [
      {
        id: "cert-n8n-101",
        title: "N8N101 - Essentials: Your First Workflows",
        issuer: "n8n",
        issued: "Jun 2026",
        credentialId: "20636412",
      },
      {
        id: "cert-n8n-102",
        title: "n8n102 - Integrations: APIs and Connected Workflows",
        issuer: "n8n",
        issued: "Jul 2026",
        credentialId: "20673646",
      },
      {
        id: "cert-n8n-103",
        title: "n8n103 — In Practice: AI, Testing, and Best Practices",
        issuer: "n8n",
        issued: "Jul 2026",
        credentialId: "20720229",
      },
    ],
  },
];

export const seminars: SeminarItem[] = [
  {
    id: "sem-bls-2025",
    title: "Basic Life Support Training",
    organizer: "Philippine Heart Association",
    year: "2025",
  },
  {
    id: "sem-mstr-2025",
    title: "STEM Enrichment Program",
    organizer: "Our Lady of Lourdes MSTR Class",
    year: "2025",
  },
  {
    id: "sem-rwc-2025",
    title: "Research Writing Convention: High-Impact Research Topics",
    organizer: "Taguig Science High School",
    year: "Feb 2025",
  },
  {
    id: "sem-ja-2024",
    title: "Business Skills Pass Program",
    organizer: "JA Philippines",
    year: "2024–2025",
  },
  {
    id: "sem-srg-2024",
    title: "Summer Robot Games International Open 2024",
    organizer: "National Event",
    year: "Jul 2024",
  },
  {
    id: "sem-nyha-2023",
    title: "NYHA Robotics 3-Day Learning Program",
    organizer: "NYHA Robotics",
    year: "2023",
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Python", "C", "C++", "Rust", "JavaScript", "TypeScript", "HTML / CSS"],
  },
  {
    id: "ai-data",
    category: "AI & Data Science",
    items: [
      "AI Quantization",
      "PyTorch",
      "JAX",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Edge Impulse",
    ],
  },
  {
    id: "systems-robotics",
    category: "Systems & Robotics",
    items: [
      "Parallel Computing",
      "ROS2",
      "Arduino / Uno Q",
      "ESP32",
      "Flask & Socket.IO",
      "MQTT / IoT Cloud",
    ],
  },
  {
    id: "tooling-web",
    category: "Tooling & Web",
    items: ["Next.js", "Tailwind CSS", "Docker", "n8n", "Git & GitHub", "Vercel"],
  },
];

// Competitions and olympiads kept intentionally understated at /experience#competitions
// (never spotlighted on Home or hero). Shows first 5 with a "Show all" toggle.
export const competitions: CompetitionItem[] = [
  {
    id: "pjdsc-2026",
    event: "Philippine Junior Data Science Challenge 2026",
    organizer: "PJDSC · National",
    year: "2026",
    track: "SureCure — Counterfeit Medicine Screening",
    outcome: "Top 10 National Finalist",
    note: "Served as ML Lead on SureCure (Nov 2026): an Android screening tool for 20 common Philippine OTC medicines and vitamins using a fine-tuned ResNet-18, conformally calibrated Mahalanobis guard, OCR, and FDA Philippines verification.",
    link: "https://github.com/Rellebruhh/SureCure",
  },
  {
    id: "iphyc-2025",
    event: "International Physics Competition 2025 Edition",
    organizer: "IPhyC · International",
    year: "2026",
    outcome: "Semi-Finalist · Featured Submission",
    note: "Submission featured internationally on iphyc.org (Feb 2026).",
    link: "https://iphyc.org/en/featured-submissions-qr-2025",
  },
  {
    id: "ioai-ph-2026",
    event: "International Olympiad in Artificial Intelligence — Philippines 2026",
    organizer: "IOAI PH · National",
    year: "2026",
    outcome: "Semi-Finalist",
  },
  {
    id: "popo-2026",
    event: "Philippine Online Physics Olympiad 2026",
    organizer: "Elimination Round · National",
    year: "2026",
    outcome: "Rank 17",
  },
  {
    id: "brainiac-vox",
    event: "BRAINIAC: Clash of the Sci-Tech Champs (Year 4)",
    organizer: "Robotics · Advanced Level (Regional)",
    year: "2026",
    track: "VOX — Medical Transport Box",
    outcome: "2nd Runner-Up",
    note: "Co-developed VOX, a multi-energy (AC, battery, solar) thermoelectric medical transport box with ESP32 real-time monitoring and integrity indicators (Jan 31, 2026).",
    link: "/papers/vox-medical-transport-box.pdf",
  },
  {
    id: "bida-lourdes",
    event: "BIDA Lourdes Best Robotics Project",
    organizer: "Our Lady of Lourdes · Regional",
    year: "2026",
    track: "Applied Medical Robotics",
    outcome: "3rd Runner-Up",
  },
  {
    id: "ppo-2026",
    event: "Philippine Physics Olympiad 2026",
    organizer: "Elimination Round · National",
    year: "2026",
    outcome: "Merit Awardee (Top 20%)",
  },
  {
    id: "ja-bsp-tagpaw",
    event: "JA Philippines Business Skills Pass",
    organizer: "JA Philippines · National",
    year: "2025–2026",
    track: "TagPaw PH (NFC Pet Tags · CEO)",
    outcome: "Top 10 National Finalist",
  },
  {
    id: "namria-nsm-2025",
    event: "NAMRIA 36th National Statistics Month Quiz Bowl Challenge",
    organizer: "NAMRIA · National",
    year: "2025",
    outcome: "6th Place",
  },
  {
    id: "step-mstr-2025",
    event: "STEM Enrichment Program (STEP) MSTR Class",
    organizer: "Our Lady of Lourdes · Regional",
    year: "2025",
    outcome: "2nd Place",
  },
  {
    id: "dstf-2025",
    event: "Division Science and Technology Fair 2025",
    organizer: "SDO-TAPAT · Mathematics & Computational Science (Individual)",
    year: "2025",
    outcome: "2nd Place · Best in Display Board",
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
  {
    id: "iaac-2025",
    event: "International Astronomy and Astrophysics Competition 2025",
    organizer: "IAAC · International",
    year: "2025",
    outcome: "Pre-Finalist",
  },
  {
    id: "code-blue-2025",
    event: "Code Blue: 3rd PHA Invitational CPR Quiz Bowl",
    organizer: "Philippine Heart Association · Regional",
    year: "2025",
    outcome: "Semi-Finalist",
  },
  {
    id: "iso-2025",
    event: "International Science Olympiad 2025 (Round 1)",
    organizer: "ISO · International",
    year: "2025",
    outcome: "Rank 82",
  },
  {
    id: "ja-dengue-slayer",
    event: "JA Philippines — The Master Dengue Slayer",
    organizer: "JA Philippines · National",
    year: "2025",
    track: "Kamias Humidifier Prototype",
    outcome: "Top 12 National Finalist",
  },
  {
    id: "noi-2025",
    event: "National Olympiad in Informatics Philippines 2025",
    organizer: "NOI.PH · National",
    year: "2025",
    outcome: "Rank 116",
    link: "https://noi.ph/2025-national-eliminations/",
  },
  {
    id: "ikmc-2025",
    event: "International Kangaroo Mathematics Competition 2025",
    organizer: "IKMC · International",
    year: "2025",
    outcome: "Bronze Medalist",
  },
  {
    id: "uplb-nmc-2025",
    event: "UPLB National Mathematics Challenge 2025",
    organizer: "University of the Philippines Los Baños",
    year: "2025",
    outcome: "Finalist",
  },
  {
    id: "ja-coy-2025",
    event: "JA Philippines Company of the Year 2025",
    organizer: "JA Philippines",
    year: "2025",
    track: "CEO",
    outcome: "Finalist",
  },
  {
    id: "robosports-2024",
    event: "RoboSports Carnival 2024",
    organizer: "BoxBot 5KG Open Division · National",
    year: "2024",
    outcome: "7th Place",
  },
];
