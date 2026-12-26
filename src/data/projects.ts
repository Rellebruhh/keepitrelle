// The project drawer loads a paper only when its entry is opened.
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
  trailer?: { src: string; captions: string };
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
    role: "Creator",
    featured: false,
    spotlight: true,
    summary:
      "Turn your notes into practice questions. Study on your own, revisit the ones you miss, or invite classmates to a live quiz.",
    description: [
      "I built Renshu to make it easier to practice recalling an idea instead of reading the same page over and over.",
    ],
    highlights: [
      "Practice with multiple choice, fill-in-the-blank and labeling questions.",
      "Keep track of study sessions with a focus timer, streaks and reminders.",
    ],
    tags: ["Study tools", "Live quizzes", "Active recall"],
    coverImage: {
      src: "/images/projects/renshu.jpg",
      alt: "Renshu cats lined up under the app’s wordmark",
    },
    trailer: { src: "/media/renshu.mp4", captions: "/media/renshu.vtt" },
    links: { demo: "https://core-seven-liart.vercel.app/" },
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
      "A portable device that watches for signs of drowsiness and alerts the driver. It runs the detection model on an Arduino Uno Q.",
    description: [
      "We trained a compact MobileNetV2 model on 8,930 images using Edge Impulse. The device measures the share of frames that show drowsiness and counts separate episodes. It uses both measures to choose between three alert levels.",
      "A local Flask dashboard shows live readings. The device also syncs with Arduino IoT Cloud, and GPT-4.1-mini generates a fatigue report after each session.",
    ],
    highlights: [
      "Best STM Research Award (UST SHS TUKLAS 2026) and Best in Research Award (Taguig Science High School).",
      "Accuracy was 97.7% on the validation set and 70% in a controlled simulation. Validation loss was 0.07 and ROC AUC was 0.98. Thirty respondents gave the system an average rating of 4.54 out of 5.",
      "Published codebase and paper archived under Zenodo DOI 10.5281/zenodo.20680096.",
    ],
    tags: ["Computer Vision", "Edge AI", "MobileNetV2", "IoT", "Arduino"],
    coverImage: {
      src: "/images/projects/eyedrivesafe.jpeg",
      alt: "The EyeDriveSafe team presenting the steering wheel and sensor prototype",
    },
    pdf: {
      url: "/papers/eyedrivesafe-paper.pdf",
      fileName: "eyedrivesafe-paper.pdf",
      pages: 51,
      sizeLabel: "1.1 MB",
      venue: "Taguig Science High School · STEM Quantitative Research",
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
      "A mathematical model that combines the location and size of a ventricular septal defect with the load on the heart. I tested the score on simulated patient groups.",
    description: [
      "For the 2025 Regional Science and Technology Fair, I built a score that combines three measurements of a ventricular septal defect. It accounts for where the opening is, its size relative to the aorta and the ratio of pulmonary to systemic blood flow.",
      "I used published outcomes for 350 infants (Cox et al., 2020) to estimate the weights for each location. I then tested how well the score separated surgical and conservative treatment profiles across 200 simulated cohorts.",
    ],
    highlights: [
      "Calibrated subtype-specific Lλ ranges from 0.4–0.6 (muscular) up to 1.3–1.5 (supracristal/malalignment).",
      "Demonstrated statistically significant separation between high- and low-risk virtual cohorts.",
      "The score still needs to be tested with real patient data before clinical use.",
    ],
    tags: ["Mathematical Modeling", "Computational Medicine", "Statistics"],
    coverImage: {
      src: null,
      alt: "VSD Hemodynamic Load model figure",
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
      "A portable cooler for medical supplies. It tracks temperature and switches between wall power, battery and solar power.",
    description: [
      "For the advanced robotics event at BRAINIAC, our team built a cooler to keep medical supplies cold during short trips and power interruptions.",
      "A Peltier module cools the insulated chamber. A DHT22 sensor feeds temperature readings to a display that shows whether the chamber is within the target range.",
    ],
    highlights: [
      "2nd Runner-Up at BRAINIAC: Clash of the Sci-Tech Champs (Robotics, Advanced Level).",
      "The mobile monitor updated within two seconds and the display checked the temperature range within five seconds.",
      "The chamber reached 8–15 °C against a target of 2–8 °C. Battery life topped out at four hours, half our eight-hour target.",
    ],
    tags: ["Robotics", "Embedded Systems", "ESP32", "IoT"],
    coverImage: {
      src: null,
      alt: "VOX medical transport box prototype",
    },
    pdf: {
      url: "/papers/vox-medical-transport-box.pdf",
      fileName: "vox-medical-transport-box.pdf",
      pages: 13,
      sizeLabel: "376 KB",
      venue:
        "BRAINIAC: Clash of the Sci-Tech Champs · Robotics (Advanced Level)",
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
      "A remote-controlled boat that sends live readings of water temperature, pH and dissolved solids back to shore.",
    description: [
      "We built AquaScout around an Arduino Nano to explore a lower-cost way to monitor freshwater in the Philippines.",
      "We checked the sensors against certified solutions, then tested how well the boat stayed afloat, kept its balance and transmitted readings.",
    ],
    highlights: [
      "Mean absolute errors against the reference readings were 0.2 pH units, 0.3 °C for temperature and 11 ppm for total dissolved solids.",
      "The boat scored 4.7 out of 5 for stability and 5 out of 5 for buoyancy. Transmission accuracy exceeded 95% within 25 meters.",
    ],
    tags: ["IoT", "Arduino", "Embedded Systems", "Environmental Tech"],
    coverImage: {
      src: null,
      alt: "AquaScout prototype boat",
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
      "We studied a repeating pattern in the digits of sums built from three consecutive natural numbers.",
    description: [
      "Take three consecutive numbers ending in a multiple of three. Raise the last number to its own power and add the other two. Then keep adding the digits of the result until only one digit remains.",
      "We grouped the examples by the remainder when the index is divided by three and tested our predictions with larger numbers.",
    ],
    highlights: [
      "The three groups gave the repeating pattern 3, 9, 9.",
      "Co-authored with 9 classmates under Precalculus faculty adviser John Cyrus E. Agustin (Nov 2024).",
    ],
    tags: ["Mathematical Modeling", "Number Theory", "Statistics"],
    coverImage: {
      src: null,
      alt: "Digital sum mathematical investigation",
    },
    pdf: {
      url: "/papers/digital-sum-pattern-math-2024.pdf",
      fileName: "digital-sum-pattern-math-2024.pdf",
      pages: 38,
      sizeLabel: "393 KB",
      venue:
        "Taguig Science High School · Precalculus Investigation (Nov 2024)",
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
      "I’m studying how reducing numerical precision affects a neural network’s size and accuracy.",
    description: [
      "I’m interested in what a model gives up when it has to fit on a smaller device. This study is still in progress.",
    ],
    highlights: [],
    tags: ["AI Quantization", "Model Compression", "In Progress"],
    coverImage: {
      src: "/images/projects/shrinkitdown.jpeg",
      alt: "Illustration of a developer and robot working at a laptop",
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
      "An Android app that checks packaging for signs of counterfeit medicine. It covers 20 over-the-counter medicines and vitamins sold in the Philippines.",
    description: [
      "For the 2026 Philippine Junior Data Science Challenge, our team built a prototype that checks two photos of a package, one of the front and one of the barcode, lot number and expiry date.",
      "A ResNet-18 model identifies the product. The app flags unfamiliar packaging and reads printed codes on the device to compare them with Philippine FDA records. A packaging match alone can’t establish that a medicine is genuine.",
    ],
    highlights: [
      "Top 10 National Finalist at the Philippine Junior Data Science Challenge 2026.",
      "A distance check helps the model flag packs outside the set it learned to recognize.",
    ],
    tags: ["Computer Vision", "PyTorch", "ResNet-18", "Python", "Open Source"],
    coverImage: {
      src: "/images/projects/surecure.jpeg",
      alt: "SureCure scan history with two flagged packages",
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
      "A searchable catalog of software from 19 public sources, designed to help developers find similar projects.",
    description: [
      "I wanted to make it easier to check what already exists before starting a new build.",
      "A Go service gathers software listings. A Rust engine then cleans the text, checks it against the safety rules and merges duplicate entries offline.",
    ],
    highlights: [
      "Strict separation between Go network harvesting and a sandboxed, no-network Rust processing engine.",
      "Changes to the data format and content removal rules go through code review.",
      "The web interface and MCP server are in development.",
    ],
    tags: ["Rust", "Go", "Systems", "Data Pipelines", "Open Source"],
    coverImage: {
      src: "/images/projects/similaire.jpeg",
      alt: "Similaire showing an entry for Ollama",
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
      "A tool for turning a Linux or Android device into a home server with adjustable memory limits and encrypted remote access.",
    description: [
      "I wanted to put spare hardware to work as a server. The Linux build targets Debian 13 and Ubuntu 24.04 or later on x86-64 and ARM64.",
      "In the local dashboard, you can set a memory limit, choose a folder or app, start the server and share an encrypted link.",
    ],
    highlights: [
      "Built in Rust and packaged for Debian on x86-64 and ARM64.",
      "The local dashboard closes after 15 minutes of inactivity. Running servers stay online.",
      "Servers start privately and can also be managed from the command line.",
    ],
    tags: ["Rust", "Systems", "Linux", "Self-Hosting", "Open Source"],
    coverImage: {
      src: "/images/projects/sayw.png",
      alt: "Dashboard for setting the memory available to a server",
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
      "An offline prototype for finding public health datasets, previewing sample files and requesting access to restricted records.",
    description: [
      "For a seven-minute speech at UP Diliman, I built a demo so the audience could try my proposal for public access to health data.",
      "Visitors can search a catalog, download sample CSV files or try a request form for restricted data. The proposed review period is ten working days.",
    ],
    highlights: [
      "The entire demo runs offline in a single HTML file on desktop and Android.",
      "This student project uses sample data and has no affiliation with DOH, PhilHealth or the FDA.",
    ],
    tags: ["Web", "HTML", "UX Prototype", "Open Source"],
    coverImage: {
      src: "/images/projects/research-access.png",
      alt: "Searchable catalog in the Research Access Window prototype",
    },
    links: {
      github: "https://github.com/Rellebruhh/research-access-window-prototype",
    },
  },
  {
    id: "retracing-computers",
    slug: "retracing-computers",
    title: "Retracing Computers",
    category: "project",
    year: "Future",
    role: "Independent project",
    status: "Planned",
    featured: false,
    summary:
      "A planned series of experiments revisiting milestones in computing history.",
    description: [
      "I want to trace how changes in hardware shaped the way people wrote programs.",
    ],
    highlights: [],
    tags: ["Computing History", "Planned", "Open Source"],
    coverImage: {
      src: null,
      alt: "Retracing Computers future project",
    },
    links: {
      github: "https://github.com/Rellebruhh/Retracing-Computers",
    },
  },
];

export const allProjectTags: string[] = Array.from(
  new Set(projects.flatMap((item) => item.tags)),
).sort((a, b) => a.localeCompare(b));
