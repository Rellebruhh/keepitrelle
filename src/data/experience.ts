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
  {
    id: "rec-cert-ml",
    title: "Calculus for ML & Data Science · Advanced Learning Algorithms",
    issuer: "Online Specialization & Kaggle Python",
    year: "2025–2026",
    kind: "Certification",
    description:
      "Completed Calculus for Machine Learning and Data Science, Advanced Learning Algorithms, and Kaggle Python.",
  },
  {
    id: "rec-cert-n8n",
    title: "n8n101 & n8n103 — Workflow & AI Automation",
    issuer: "n8n Academy",
    year: "2026",
    kind: "Certification",
    description:
      "Completed N8N101 (Essentials: Your First Workflows) and n8n103 (In Practice: AI, Testing, and Best Practices).",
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
    id: "sem-ja-2024",
    title: "Business Skills Pass Program",
    organizer: "JA Philippines",
    year: "2024–2025",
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
    organizer: "PJDSC",
    year: "2026",
    track: "SureCure — Counterfeit Medicine Screening",
    outcome: "Top 10 National Finalist",
    note: "Served as ML Lead on SureCure (Nov 2026): an Android screening tool for 20 common Philippine OTC medicines and vitamins using a fine-tuned ResNet-18, conformally calibrated Mahalanobis guard, OCR, and FDA Philippines verification.",
    link: "https://github.com/Rellebruhh/SureCure",
  },
  {
    id: "brainiac-vox",
    event: "BRAINIAC: Clash of the Sci-Tech Champs",
    organizer: "Robotics · Advanced Level Category",
    year: "2026",
    track: "VOX — Medical Transport Box",
    outcome: "2nd Runner-Up",
    note: "Co-developed VOX, a multi-energy (AC, battery, solar) thermoelectric medical transport box with ESP32 real-time monitoring and integrity indicators.",
    link: "/papers/vox-medical-transport-box.pdf",
  },
  {
    id: "bida-lourdes",
    event: "BIDA Lourdes Best Robotics Project",
    organizer: "Our Lady of Lourdes",
    year: "2026",
    track: "Applied Medical Robotics",
    outcome: "3rd Runner-Up",
  },
  {
    id: "ppo-2026",
    event: "Philippine Physics Olympiad 2026",
    organizer: "PPO",
    year: "2026",
    outcome: "Merit Awardee",
  },
  {
    id: "ja-bsp-tagpaw",
    event: "JA Philippines Business Skills Pass",
    organizer: "JA Philippines",
    year: "2025–2026",
    track: "TagPaw PH (NFC Pet Tags · CEO)",
    outcome: "Top 10 National Finalist",
  },
  {
    id: "ja-dengue-slayer",
    event: "JA Philippines — The Master Dengue Slayer",
    organizer: "JA Philippines",
    year: "2025",
    track: "Kamias Humidifier Prototype",
    outcome: "Top 12 Finalist",
  },
  {
    id: "dstf-2025",
    event: "Division Science and Technology Fair 2025",
    organizer: "SDO-TAPAT · Mathematics & Computational Science (Individual)",
    year: "2025",
    outcome: "2nd Place",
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
    id: "iso-2025",
    event: "International Science Olympiad 2025",
    organizer: "International",
    year: "2025",
    outcome: "Rank 84",
  },
  {
    id: "noi-2025",
    event: "National Olympiad in Informatics Philippines 2025",
    organizer: "NOI.PH",
    year: "2025",
    outcome: "Rank 112",
  },
  {
    id: "ikmc-2025",
    event: "International Kangaroo Mathematics Competition 2025",
    organizer: "IKMC",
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
];
