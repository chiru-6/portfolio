// Everything a visitor reads lives here. Edit this file to update the site.

export const PROFILE = {
  name: "Chirandan Raaman Murugan",
  short: "Chiru",
  role: "Software Engineer · AI & Full-Stack",
  tagline: "I write software the way I play chess: a few moves ahead.",
  location: "Lubbock, Texas",
  coords: "33.58° N · 101.86° W",
  status: "MS Computer Science @ Texas Tech · Open to Summer 2027 internships",
  email: "cmurugan@ttu.edu",
  links: {
    github: "https://github.com/chiru-6",
    linkedin: "https://www.linkedin.com/in/chirandan",
    leetcode: "https://leetcode.com/u/chiru6/",
    blog: "https://c2.hashnode.dev",
  },
  chessUsername: "chiru6",
  /** Optional: a Formspree form id (e.g. "xyzabcd") to receive messages. Empty = opens the visitor's email app. */
  formspreeId: "",
};

export const ABOUT = {
  intro:
    "I'm Chiru, a Computer Science grad student at Texas Tech, originally from Bangalore. I like the moment when a messy problem suddenly has a shape, and I build the software that gets it there.",
  body: [
    "Before TTU I worked across very different kinds of engineering: test-data and load-analysis tools for aircraft components at Hindustan Aeronautics Limited, e-commerce and ride-booking apps at a startup, real-time talking 3D avatars in NVIDIA Omniverse, and NLP models that make sense of customer reviews.",
    "Right now I'm looking for a Summer 2027 internship in software engineering, AI/ML or full-stack development, somewhere I can ship real things and learn from people better than me.",
  ],
  facts: [
    { label: "Based in", value: "Lubbock, TX" },
    { label: "Studying", value: "MS CS, Texas Tech" },
    { label: "Internships", value: "4, across aerospace, startups & AI" },
    { label: "Off the keyboard", value: "Chess ♞ · Basketball 🏀" },
  ],
};

export interface Job {
  role: string;
  org: string;
  place: string;
  dates: string;
  summary: string;
  points: string[];
  tech: string[];
}

// Chronological: the rook "lifts" up the board one internship at a time.
export const EXPERIENCE: Job[] = [
  {
    role: "Artificial Intelligence Intern",
    org: "Coratia Technologies",
    place: "Bangalore",
    dates: "May – Jun 2023",
    summary: "NLP sentiment analysis for customer feedback and product reviews.",
    points: [
      "Fine-tuned text classifiers that cut manual review effort by 35% and sped up processing by 40%",
      "Built preprocessing and Word2Vec/BERT embedding pipelines with Python and spaCy",
      "Trained TensorFlow/PyTorch models to 87% accuracy (+15% over baseline) and served them via Flask in Docker",
    ],
    tech: ["Python", "TensorFlow", "PyTorch", "spaCy", "BERT", "Flask", "Docker"],
  },
  {
    role: "NVIDIA Omniverse Intern",
    org: "Bock AI",
    place: "Bangalore",
    dates: "Apr – Sep 2024",
    summary: "A 3D face model that speaks user-provided text in real time.",
    points: [
      "Wrote Python pipelines converting speech to text and driving a 3D avatar live",
      "Rendered realistic facial animation and lip-sync with Omniverse, Maya and Blender for client demos",
      "Supported face-text detection and visualization R&D with Omniverse simulation",
    ],
    tech: ["Python", "NVIDIA Omniverse", "Maya", "Blender"],
  },
  {
    role: "Software Developer Intern",
    org: "Bock AI",
    place: "Bangalore",
    dates: "Oct 2024 – Oct 2025",
    summary: "Shipped a mobile e-commerce app and a location-aware ride-booking app.",
    points: [
      "Built product listings, auth, cart, payments and order tracking with Flutter, React Native and Firebase",
      "Built real-time driver tracking, fare estimation, booking history and in-app chat",
      "Integrated Razorpay with secure modular APIs and optimized queries, then load-tested for scale",
      "Set up Git workflows, CI/CD pipelines and code reviews with cross-functional teams",
    ],
    tech: ["Flutter", "React Native", "Firebase", "Razorpay", "CI/CD"],
  },
  {
    role: "Engineering Intern",
    org: "Hindustan Aeronautics Limited (HAL)",
    place: "Bangalore",
    dates: "Nov 2025 – Apr 2026",
    summary: "Data systems for aircraft component testing and inspection records.",
    points: [
      "Designed a SQLite + CSV backend for accurate, traceable test-data storage and retrieval",
      "Built an interactive dashboard with dynamic visualizations for engineers",
      "Developed a load-testing app analyzing structural behavior under simulated conditions",
      "Shipped a PyQt/PySide desktop GUI held to Google Python Style with Pylint",
    ],
    tech: ["Python", "SQLite", "PyQt / PySide", "Data viz", "Pylint"],
  },
];

export interface Project {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  context: string;
  links: { label: string; href: string }[];
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Grounded",
    tagline: "A chatbot that only answers from your sources",
    description:
      "A public chatbot that answers strictly from a curated knowledge base, cites numbered source excerpts and says \"I don't know\" when the sources don't cover a question. Visitors rate answers, and an admin inbox turns each correction into a new knowledge entry plus a regression test, so the bot improves through retrieval rather than unreviewed fine-tuning.",
    tech: ["TypeScript", "React", "Cloudflare Workers", "D1 full-text search", "Workers AI · Llama 3.3 70B", "RAG"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://grounded-chatbot.chirandan.workers.dev" },
      { label: "Code", href: "https://github.com/chiru-6/grounded-chatbot" },
    ],
    accent: "#06b6d4",
  },
  {
    name: "BTC Trading Bot",
    tagline: "Honest ML research on Bitcoin, then paper trading",
    description:
      "Pulls Coinbase market data, engineers 17 features and trains classifiers with embargoed walk-forward validation, then backtests them after fees and slippage against buy-and-hold before running the winner as a paper-trading bot. Most of the code exists to stop backtests from lying: no-lookahead tests, a true holdout and selection-bias warnings.",
    tech: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "GitHub Actions"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/btc-trading-bot/" },
      { label: "Code", href: "https://github.com/chiru-6/btc-trading-bot" },
    ],
    accent: "#f7931a",
  },
  {
    name: "raft-kv",
    tagline: "A distributed key-value store on my own Raft",
    description:
      "A strongly consistent key-value store built on a from-scratch Raft implementation in Go with zero dependencies. It has Pre-Vote, fast log backtracking, CRC-checked durable storage and group commit (about 3× durable write throughput), plus linearizable reads, compare-and-swap and exactly-once writes. Kill the leader and a new one is elected in about a quarter of a second.",
    tech: ["Go", "Raft consensus", "Distributed systems", "HTTP", "CI"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/raft-kv/" },
      { label: "Code", href: "https://github.com/chiru-6/raft-kv" },
    ],
    accent: "#00add8",
  },
  {
    name: "Intern Radar",
    tagline: "A daily data pipeline for internship postings",
    description:
      "Collects internship postings from SimplifyJobs, Greenhouse and Lever every morning, then cleans, deduplicates and tracks each one from open to closed in dbt on DuckDB. The first run turned 17,641 raw listings into 15,108 unique postings, and a GitHub Actions cron republishes the trends dashboard daily.",
    tech: ["Python", "dbt", "DuckDB", "SQL", "GitHub Actions", "GitHub Pages"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/intern-radar/" },
      { label: "Code", href: "https://github.com/chiru-6/intern-radar" },
    ],
    accent: "#a855f7",
  },
  {
    name: "Forge",
    tagline: "A local coding workbench on a LoRA fine-tune",
    description:
      "A coding-assistant site backed by Qwen2.5-Coder-1.5B and a LoRA adapter I trained myself, with Build, Explain and Debug modes for Python and JavaScript. It runs locally with no paid API, and the repo includes the training script, dataset and a measured training report.",
    tech: ["Python", "PyTorch", "Transformers", "PEFT / LoRA", "Qwen2.5-Coder"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/forge-coder/" },
      { label: "Code", href: "https://github.com/chiru-6/forge-coder" },
    ],
    accent: "#ef4444",
  },
  {
    name: "One Health Hub",
    tagline: "Advaya National Hackathon 2025 · Finalist",
    description:
      "A full-stack healthcare app for storing medical records, tracking pills with reminders and finding health information. Its AI service is a RAG chatbot that retrieves from a medical knowledge base with BM25 and streams answers from a Groq LLM, alongside a medical-text simplifier.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Flask", "BM25", "Groq"],
    context: "Hackathon · Finalist · Team of 3 · 2025",
    links: [
      { label: "Live", href: "https://one-health-hub.onrender.com" },
      { label: "Code", href: "https://github.com/chiru-6/One_Health_Hub" },
    ],
    accent: "#f43f5e",
  },
  {
    name: "StudySpark",
    tagline: "Notes → summaries, flashcards & quizzes",
    description:
      "Upload a PDF or paste lecture notes and get a TextRank summary, key terms, flip-card flashcards mined from definitions, and fill-in-the-blank quizzes. All the NLP is implemented in the app itself, with no paid AI API.",
    tech: ["Python", "Flask", "scikit-learn", "NetworkX", "React", "TypeScript"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://studyspark-pnnb.onrender.com/" },
      { label: "Code", href: "https://github.com/chiru-6/studyspark" },
    ],
    accent: "#8b5cf6",
  },
  {
    name: "ArenaTrack",
    tagline: "Open-field mouse tracking in the browser",
    description:
      "Load a top-down video of a mouse or rat and it tracks the animal frame by frame with background subtraction, then reports distance, speed, time in center, center entries and immobility, with path, heatmap and CSV export. A built-in simulator checks its own accuracy: about 0.24 cm mean position error.",
    tech: ["JavaScript", "Canvas", "Computer vision", "No dependencies"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/arenatrack/" },
      { label: "Code", href: "https://github.com/chiru-6/arenatrack" },
    ],
    accent: "#14b8a6",
  },
  {
    name: "ReliaLab",
    tagline: "Reliability statistics for rehab research",
    description:
      "Paste a subjects × sessions table and get all six intraclass correlation coefficients with 95% CIs, SEM, MDC95 and a Bland–Altman plot, plus a teaching simulator. It reproduces the published Shrout & Fleiss (1979) example and matches the Pingouin library.",
    tech: ["JavaScript", "Statistics", "Data viz", "No dependencies"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/relialab/" },
      { label: "Code", href: "https://github.com/chiru-6/relialab" },
    ],
    accent: "#eab308",
  },
  {
    name: "DairyDesk",
    tagline: "Dairy shop management, rebuilt",
    description:
      "A full rewrite of a PHP/MySQL dairy shop system as a fast single-page app: point-of-sale billing, invoices, stock tracking, reports and CSV export. It fixes the original's SQL injection and unsalted MD5 passwords and snapshots prices on each invoice, all in one dependency-free file.",
    tech: ["JavaScript", "HTML/CSS", "Web Crypto", "localStorage"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-6.github.io/dairydesk/" },
      { label: "Code", href: "https://github.com/chiru-6/dairydesk" },
    ],
    accent: "#60a5fa",
  },
  {
    name: "Chiru: Monthly Budget",
    tagline: "A calmer home for your monthly budget",
    description:
      "A private budgeting workspace with category budgets, recurring bills, savings goals and Excel/CSV statement import. Per-account cloud storage uses server-side authorization and atomic revision checks, so saves from two devices can't clobber each other.",
    tech: ["Next.js", "React", "TypeScript", "Cloudflare D1", "Drizzle ORM"],
    context: "Personal project · 2026",
    links: [
      { label: "Live", href: "https://chiru-monthly-budget.woollyrain15.chatgpt.site/" },
      { label: "Code", href: "https://github.com/chiru-6/chiru-monthly-budget" },
    ],
    accent: "#22c55e",
  },
  {
    name: "Aircraft Test-Data & Load Analysis",
    tagline: "Hindustan Aeronautics Limited",
    description:
      "A desktop system for aircraft component testing and inspection records, built for accuracy and traceability. It has a SQLite backend fed from CSV sources, an interactive dashboard for adding records and generating charts, and a load-testing module that analyzes structural behavior under simulated conditions.",
    tech: ["Python", "PyQt / PySide", "SQLite", "Matplotlib"],
    context: "Internship · Internal tool · 2025–26",
    links: [],
    accent: "#38bdf8",
  },
  {
    name: "Ride-Booking App",
    tagline: "Bock AI · BOCK Chain",
    description:
      "A location-aware ride-booking app with real-time driver tracking, fare estimation, booking history and in-app chat. It runs on Firebase Realtime Database and Razorpay payments, with load testing done before launch.",
    tech: ["React Native", "Firebase", "Razorpay", "Maps"],
    context: "Internship · Client project · 2024–25",
    links: [],
    accent: "#f59e0b",
  },
  {
    name: "Sentiment Analysis Model",
    tagline: "Opinion mining with LSTMs",
    description:
      "A model that classifies text as positive, negative or neutral for social-media and customer-feedback analysis. It covers tokenization, stop-word removal and word embeddings, then an LSTM trained on labeled data that reaches 87% accuracy.",
    tech: ["Python", "TensorFlow", "NLTK", "scikit-learn", "LSTM"],
    context: "Academic project · 2023",
    links: [],
    accent: "#ec4899",
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Go", "Java", "C++", "C", "JavaScript", "TypeScript", "Dart", "SQL", "HTML/CSS"] },
  { group: "Web & Mobile", items: ["React", "Next.js", "Node.js", "Flask", "Django", "Flutter", "React Native"] },
  { group: "AI / ML & Data", items: ["TensorFlow", "PyTorch", "scikit-learn", "spaCy", "NLTK", "NLP", "RAG", "LoRA fine-tuning", "Tableau", "Power BI"] },
  { group: "Data & Cloud", items: ["MySQL", "MongoDB", "SQLite", "Firebase", "DuckDB", "dbt", "Cloudflare Workers & D1", "AWS", "Docker"] },
  { group: "Craft", items: ["Git & GitHub", "CI/CD", "Code review", "Testing", "Data structures", "OOP"] },
];

export const HIGHLIGHTS = {
  awards: [
    { title: "1st place, Inter-Department Chess Competition", detail: "Chess Club, CMR Institute of Technology · 30 players", year: "2025", icon: "♛" },
    { title: "1st place, Cyber Ninja", detail: "Cybersecurity group discussion · Coding Ninjas Club, CMRIT", year: "2022", icon: "🛡" },
    { title: "3rd place, Technocrat coding competition", detail: "Synchronize Science & IT fest · 50 participants", year: "2018", icon: "⌨" },
    { title: "Finalist, Advaya National Hackathon", detail: "Built One Health Hub with a team of 3", year: "2025", icon: "⚡" },
  ],
  certifications: [
    "Web Development Masterclass · Udemy (2024)",
    "Artificial Intelligence · IIT Bhubaneswar (2023)",
    "Amazon Web Services · IIT Bhubaneswar (2023)",
    "Python for Data Science & ML Bootcamp · Udemy (2023)",
  ],
};

export const EDUCATION = [
  {
    school: "Baldwin Boys' High School & Christ Junior College",
    degree: "Schooling, then PCMB (Physics, Chemistry, Maths, Biology)",
    place: "Bangalore",
    detail: "CGPA 3.92 / 4 (school) · 3.62 / 4 (PCMB)",
    dates: "",
  },
  {
    school: "CMR Institute of Technology",
    degree: "B.E. Computer Science Engineering (Data Science)",
    place: "Bangalore",
    detail: "CGPA 3.6 / 4 · Represented the AI&DS department in basketball",
    dates: "",
  },
  {
    school: "Texas Tech University",
    degree: "M.S. Computer Science",
    place: "Lubbock, Texas",
    detail: "Expected December 2027",
    dates: "Aug 2026 – Dec 2027",
  },
];
