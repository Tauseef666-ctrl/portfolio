/**
 * ============================================================================
 *  PROFILE DATA — edit everything about the site from this single file.
 *  Every section reads from here. Keep the structure; change the values.
 * ============================================================================
 */

export const profile = {
  name: "Tauseef Khan",
  shortName: "TAUSEEF.KHAN",
  roles: [
    "Technology Enthusiast",
    "Developer",
    "UI/UX Designer",
    "Software Tester",
    "AI Prompt Engineer",
  ],
  heroIntro:
    "I build digital experiences, explore emerging technologies, and turn ideas into functional, engaging products.",
  heroRoles: [
    {
      name: "Technology Enthusiast",
      tagline:
        "I build digital experiences, explore emerging technologies, and turn ideas into functional, engaging products.",
    },
    {
      name: "Developer",
      tagline:
        "I write clean, maintainable code across web, mobile, and desktop — and turn features into products people actually ship.",
    },
    {
      name: "UI/UX Designer",
      tagline:
        "I design interfaces that feel intuitive, look intentional, and guide people without getting in their way.",
    },
    {
      name: "Software Tester",
      tagline:
        "I think in test cases — I break things on purpose so users never hit bugs by accident.",
    },
    {
      name: "AI Prompt Engineer",
      tagline:
        "I explore and steer AI models with carefully engineered prompts, turning them into smarter, more useful tools.",
    },
  ],
};

export const heroOrbLabels = [
  "Code",
  "AI",
  "Web",
  "Mobile",
  "UI/UX",
  "Testing",
  "Automation",
];

export const perspective = {
  heading: "My Perspective",
  body: "Technology is more than writing code. It's about understanding problems, designing meaningful experiences, experimenting with new ideas, and continuously learning. I enjoy exploring different areas of technology and combining creativity with technical thinking to build useful digital experiences.",
};

/* -------------------------------------------------------------------------- */
/*  SKILLS                                                                    */
/* -------------------------------------------------------------------------- */

export type SkillGroup = {
  id: string;
  label: string;
  icon: string;
  accent: string;
  skills: { name: string; note: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "development",
    label: "Development",
    icon: "C",
    accent: "#22d3ee",
    skills: [
      { name: "Mobile App Development", note: "Building mobile apps with modern Android tooling and clean structure." },
      { name: "Android Development", note: "Developing Android applications using the Android SDK." },
      { name: "Web Development", note: "Crafting responsive, fast, and accessible websites." },
      { name: "Responsive Website Design", note: "Layouts that adapt beautifully across every screen size." },
    ],
  },
  {
    id: "design",
    label: "Design",
    icon: "D",
    accent: "#e879f9",
    skills: [
      { name: "UI/UX Design", note: "Designing intuitive, engaging user experiences." },
      { name: "Interface Design", note: "Clean, modern interfaces with a clear visual hierarchy." },
      { name: "Photo Editing", note: "Enhancing and editing visuals with care and precision." },
      { name: "Visual Design", note: "Using color, typography and layout to communicate clearly." },
    ],
  },
  {
    id: "technology",
    label: "Technology",
    icon: "T",
    accent: "#8b5cf6",
    skills: [
      { name: "AI & Prompt Engineering", note: "Exploring AI tools and crafting effective prompts." },
      { name: "Automation", note: "Automating repetitive tasks to save time and reduce errors." },
      { name: "Software Testing", note: "Finding bugs, thinking in test cases, evaluating usability." },
      { name: "Problem Solving", note: "Breaking problems down and building practical solutions." },
    ],
  },
];

export const tools = [
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Tailwind CSS",
  "Android SDK",
  "Kotlin Multiplatform",
  "Compose Multiplatform",
  "Jetpack Compose",
  "Node.js",
  "Express",
  "Three.js",
  "Framer Motion",
  "MediaPipe",
  "Ollama",
  "Git",
  "GitHub",
  "Vercel",
  "AI Tools",
];

/* -------------------------------------------------------------------------- */
/*  LANGUAGES — every language used across my GitHub repositories.            */
/* -------------------------------------------------------------------------- */

export type Language = {
  name: string;
  note: string;
  accent: string;
  usage: string[];
};

export const languages: Language[] = [
  {
    name: "TypeScript",
    note: "My primary language — powers most of my web platforms, React and Next.js apps and this portfolio.",
    accent: "#3b82f6",
    usage: ["React", "Next.js", "3D"],
  },
  {
    name: "JavaScript",
    note: "Core interactive logic across my websites, learning apps and browser games.",
    accent: "#f7df1e",
    usage: ["Web", "Games", "Scripting"],
  },
  {
    name: "HTML",
    note: "The foundation of every site and lesson-based learning app I build.",
    accent: "#f97316",
    usage: ["Web", "Learning apps"],
  },
  {
    name: "CSS",
    note: "Responsive layouts, visual design and animations across all my frontends.",
    accent: "#38bdf8",
    usage: ["Web", "UI Design"],
  },
  {
    name: "Kotlin",
    note: "My modern Android language — used in native apps like Evolve.",
    accent: "#e879f9",
    usage: ["Android apps"],
  },
  {
    name: "Java",
    note: "Android development — powering the RopeTyper game and cyber lessons.",
    accent: "#fb7185",
    usage: ["Android", "Games"],
  },
  {
    name: "Python",
    note: "AI voice assistant with Luna, cyber tooling and scripting experiments.",
    accent: "#34d399",
    usage: ["AI", "Automation", "CLI"],
  },
  {
    name: "Shell",
    note: "Bash terminal automation and tooling scripts.",
    accent: "#a3e635",
    usage: ["Tooling", "Automation"],
  },
  {
    name: "React",
    note: "UI library behind nearly every web app and platform I ship.",
    accent: "#22d3ee",
    usage: ["Web apps", "SPAs"],
  },
  {
    name: "Next.js",
    note: "Framework powering B.Sc Companion, CAT PREP and 2nd Year Lateral.",
    accent: "#94a3b8",
    usage: ["Web apps", "SSR"],
  },
  {
    name: "Vite",
    note: "Fast build tool for my React and TypeScript projects.",
    accent: "#8b5cf6",
    usage: ["Build", "Tooling"],
  },
  {
    name: "Tailwind CSS",
    note: "Utility-first styling used across my modern frontends.",
    accent: "#818cf8",
    usage: ["Styling", "UI"],
  },
  {
    name: "Three.js",
    note: "3D graphics powering this portfolio and Space Research Platform.",
    accent: "#a78bfa",
    usage: ["3D", "WebGL"],
  },
  {
    name: "React Three Fiber",
    note: "React renderer for building Three.js scenes declaratively.",
    accent: "#c084fc",
    usage: ["3D", "React"],
  },
  {
    name: "Tauri",
    note: "Desktop shell for the Luna AI voice assistant on Windows.",
    accent: "#f9a8d4",
    usage: ["Desktop", "AI"],
  },
  {
    name: "Node.js",
    note: "JavaScript runtime for tooling, servers and automation.",
    accent: "#4ade80",
    usage: ["Runtime", "Tooling"],
  },
  {
    name: "React Native",
    note: "Cross-platform mobile framework for T2S Study Together.",
    accent: "#38bdf8",
    usage: ["Mobile", "Apps"],
  },
  {
    name: "Expo",
    note: "Mobile development workflow for React Native builds.",
    accent: "#64748b",
    usage: ["Mobile", "Apps"],
  },
  {
    name: "Pyodide",
    note: "Runs Python in the browser — powers Python Learn App.",
    accent: "#fbbf24",
    usage: ["Python in browser", "Learning"],
  },
  {
    name: "Capacitor",
    note: "Wraps web apps into native Android/iOS — used in Noorul Quran.",
    accent: "#2dd4bf",
    usage: ["Mobile", "Native wrapper"],
  },
  {
    name: "Android Studio",
    note: "My Android development environment for Evolve, RopeTyper and CyberSec Hub.",
    accent: "#16a34a",
    usage: ["Android", "IDE"],
  },
  {
    name: "Framer Motion",
    note: "Animations and transitions in this portfolio.",
    accent: "#ec4899",
    usage: ["Animation", "React"],
  },
  {
    name: "MediaPipe",
    note: "Real-time webcam hand tracking in Ninja Slice.",
    accent: "#06b6d4",
    usage: ["Computer vision", "Web"],
  },
  {
    name: "Ollama",
    note: "Local LLM runtime behind Luna AI's offline voice assistant.",
    accent: "#ef4444",
    usage: ["AI", "Local LLM"],
  },
  {
    name: "Git",
    note: "Version control for all my projects.",
    accent: "#fb923c",
    usage: ["Version control"],
  },
  {
    name: "GitHub",
    note: "Hosting, collaboration and deployment for my open-source work.",
    accent: "#e2e8f0",
    usage: ["Hosting", "CI/CD"],
  },
  {
    name: "Vercel",
    note: "Deployment platform for most of my live web apps.",
    accent: "#22c55e",
    usage: ["Deploy", "Hosting"],
  },
  {
    name: "Netlify",
    note: "Hosting for my browser experiments and games.",
    accent: "#f97316",
    usage: ["Deploy", "Hosting"],
  },
];

/* -------------------------------------------------------------------------- */
/*  PROJECTS — replace the example entries with your real projects.           */
/*  Leave `github` / `demo` empty to hide the button.                         */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  contribution: string;
  status: string;
  github?: string;
  demo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "np-desktop",
    name: "NP Desktop",
    tagline: "Free, open-source streaming client for Windows, Linux and Android TV — YouTube and more, no ads, no account.",
    description:
      "A rebuilt, desktop-first fork of NewPipe built with Kotlin Multiplatform and Compose. NP Desktop plays video and audio from YouTube, YouTube Music, SoundCloud, PeerTube, Bandcamp and more — with no ads, no tracking and no account. It ships a glassmorphism UI, D-pad navigation for Android TV, downloads, watch history, a mini-player and an in-process SABR media relay.",
    technologies: ["Kotlin Multiplatform", "Compose Multiplatform", "libVLC", "Android TV"],
    contribution:
      "Author and developer of the desktop and Android TV rebuild — built on the open-source NewPipe core and extractor, with credit to the NewPipe team.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/NP-Desktop",
    demo: "",
    accent: "#ef4444",
  },
  {
    id: "trashpanda",
    name: "Trashpanda",
    tagline: "Windows cleaner for the AI-agent era — scans, explains and safely clears developer junk. Leaves your files alone.",
    description:
      "A local-first Windows cleaner that targets what Storage Sense ignores: AI-agent session databases, duplicate CLI installs, npm/Gradle/pip caches, bundled browsers and stale build outputs. Every item is explained in plain language and risk-coded, scans are read-only by default, and deletions go to the Recycle Bin with a receipt you can undo.",
    technologies: ["Kotlin", "Compose Desktop", "Windows"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/Trashpanda",
    demo: "",
    accent: "#f59e0b",
  },
  {
    id: "devflow-ai",
    name: "DevFlow AI",
    tagline: "Release-readiness and maintenance assistant built for the IBM Bob 2.0 Hackathon — five analysis modules, one prioritised action plan.",
    description:
      "DevFlow AI replaces a seven-step manual release checklist with one automated workflow. Five analysis modules — code health, tests, documentation, configuration and build readiness — run in sequence, and their findings are deduplicated, severity-ranked and turned into a prioritised action plan and Release Readiness Report. It executes real npm install and test commands and reports measured timings, not estimates.",
    technologies: ["Node.js", "Express", "React", "Vite", "IBM Bob"],
    contribution:
      "Built during the IBM Bob 2.0 Hackathon using IBM Bob plan and agent modes with parallel subagents.",
    status: "Live",
    github: "https://github.com/Tauseef666-ctrl/ibm-bob-devflow",
    demo: "https://ibm-bob-devflow-tauseef666-ctrls-projects.vercel.app/",
    accent: "#818cf8",
  },
  {
    id: "chrono-study",
    name: "Chrono Study",
    tagline: "Native Android study clock, screensaver and focus timer that turns every session into a real, persistent study record.",
    description:
      "Chrono Study turns an Android phone into a distraction-free study instrument: a landscape digital clock and screensaver on the desk, and a complete study system when picked up. Built natively with Kotlin, Jetpack Compose and Material 3, it combines subjects and chapters, Pomodoro and custom focus timers, a daily planner, analytics and exam prep — fully offline, with every statistic derived from a local Room database.",
    technologies: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Android"],
    contribution: "Author and developer of the project.",
    status: "In Development",
    github: "https://github.com/Tauseef666-ctrl/Chrono-study",
    demo: "",
    accent: "#38bdf8",
  },
  {
    id: "space-research",
    name: "Space Research Platform",
    tagline: "Interactive 3D platform to explore the solar system, exoplanets, asteroids and NASA research data.",
    description:
      "An immersive 3D space research platform. Fly through the solar system, inspect exoplanets and asteroids, and browse real NASA research data — all inside an interactive 3D environment.",
    technologies: ["TypeScript", "React", "Three.js"],
    contribution: "Concept, design and development — built by me.",
    status: "Live",
    github: "https://github.com/Tauseef666-ctrl/PLANET-RESEARCH",
    demo: "https://planet-research.vercel.app/",
    accent: "#60a5fa",
  },
  {
    id: "ecoscore",
    name: "EcoScore",
    tagline: "CBSE Class 12 Economics learning platform — understand concepts, practise smarter, revise faster, score better.",
    description:
      "A focused learning platform for CBSE Class 12 Economics covering Macroeconomics and Indian Economic Development, built to make concepts click and revision efficient.",
    technologies: ["React", "Next.js"],
    contribution: "Concept, design and development — built by me.",
    status: "Live",
    github: "",
    demo: "https://economics-beta.vercel.app/",
    accent: "#fbbf24",
  },
  {
    id: "ninja-slice",
    name: "Ninja Slice",
    tagline: "A Fruit Ninja-style browser game you control with your hands — real-time webcam hand tracking slices the fruit.",
    description:
      "A browser slicing game powered by webcam hand tracking. Your hands become blades — slash flying fruit in real time using MediaPipe hand-tracking, no controller needed.",
    technologies: ["JavaScript", "MediaPipe", "Webcam Tracking"],
    contribution: "Concept, design and development — built by me.",
    status: "Live",
    github: "",
    demo: "https://fruitninja-by.netlify.app/",
    accent: "#fb923c",
  },
  {
    id: "btech-prep",
    name: "CSE Entrance Prep",
    tagline: "Smart study tracker for CSE entrance preparation — organised subjects, progress tracking and revision planning.",
    description:
      "An offline-first study companion for CSE entrance preparation. Track subjects, monitor progress and plan revisions with a clean, distraction-free interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    contribution: "Concept, design and development — built by me.",
    status: "Live",
    github: "",
    demo: "https://btech-prep.netlify.app/",
    accent: "#34d399",
  },
  {
    id: "luna-ai",
    name: "Luna AI",
    tagline: "Personal AI voice assistant for Windows 11 — offline multilingual voice, 3D avatars with lipsync and task automation.",
    description:
      "A desktop AI voice assistant that works offline-first with English, Hindi and Urdu voice support. Features 3D animated avatars with lipsync, task automation, and both local (Ollama) and cloud modes.",
    technologies: ["Python", "Tauri", "TypeScript", "Ollama"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/luna-ai",
    demo: "",
    accent: "#a78bfa",
  },
  {
    id: "t2s",
    name: "T2S — Study Together",
    tagline: "Three friends, one journey — a group study app with quizzes, shared notes, AI chat, focus timer and exam prep.",
    description:
      "A futuristic group study app built for three Diploma CSE friends. Study groups, subject quizzes, shared notes and resources, an AI chat for core CS subjects, a Pomodoro focus timer and exam preparation — all in one place.",
    technologies: ["React Native", "Expo", "TypeScript"],
    contribution: "Author and developer of the project.",
    status: "In Development",
    github: "",
    demo: "",
    accent: "#f472b6",
  },
  {
    id: "cybersec-hub",
    name: "CyberSec Hub",
    tagline: "Learn cybersecurity from scratch — an Android app with 7 tracks, 39 lessons, a sandboxed terminal and completion certificates.",
    description:
      "A complete cybersecurity learning app for Android. Learners move through structured tracks and lessons, practise inside a safe sandboxed terminal, and earn completion certificates as they progress.",
    technologies: ["Android", "HTML", "Cybersecurity"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/cybersec-hub",
    demo: "",
    accent: "#22d3ee",
  },
  {
    id: "evolve",
    name: "Evolve",
    tagline: "A gamified todo app that reminds you to evolve as a human — set goals, complete tasks, earn XP and level up.",
    description:
      "Evolve turns daily tasks into a game. Completing goals earns experience points and levels, making personal growth something you actually want to keep doing.",
    technologies: ["Kotlin", "Android"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/evolve",
    demo: "",
    accent: "#e879f9",
  },
  {
    id: "ropetyper",
    name: "RopeTyper",
    tagline: "An Android typing game designed to improve your WPM and accuracy through engaging, interactive gameplay.",
    description:
      "A typing game that challenges you across multiple difficulty levels and tracks your progress over time — built to make practising typing genuinely fun.",
    technologies: ["Java", "Android", "Game Design"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/ropetyper",
    demo: "",
    accent: "#8b5cf6",
  },
  {
    id: "python-learn-app",
    name: "Python Learn App",
    tagline: "An interactive Python learning platform for beginners with 23 chapters, real code execution, gamification and a dark hacker UI.",
    description:
      "A beginner-friendly platform that teaches Python through 23 chapters, lets learners run real code, and keeps motivation up with gamification and a sleek dark interface.",
    technologies: ["TypeScript", "Python", "Web Development"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/python-learn-app",
    demo: "",
    accent: "#3b82f6",
  },
  {
    id: "cat-prep",
    name: "CAT PREP",
    tagline: "Smart CAT exam preparation platform — practice questions, track progress and ace the exam.",
    description:
      "A focused preparation platform for CAT aspirants. Practise quant, verbal and logical reasoning questions, track your progress over time and build exam-day confidence with a clean, distraction-free interface.",
    technologies: ["TypeScript", "React", "Vercel"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/CAT-PREP",
    demo: "https://cat-prep-omega.vercel.app/",
    accent: "#f97316",
  },
  {
    id: "bsc-companion",
    name: "B.Sc Companion",
    tagline: "Modern mobile-first B.Sc. study companion — syllabus, notes, resources and progress tracking.",
    description:
      "A mobile-first study companion for B.Sc. students built with Next.js and Tailwind CSS. Access syllabus content, organised notes, study resources and track your academic progress across semesters.",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/bsc-companion",
    demo: "https://bsc-pi.vercel.app/",
    accent: "#06b6d4",
  },
  {
    id: "noorul-quran",
    name: "Noorul Quran",
    tagline: "Read. Listen. Reflect. — A complete, production-quality Quran web application.",
    description:
      "A production-quality Quran web application featuring Arabic text, translation, audio recitation and a reflective reading experience. Built to make engaging with the Quran effortless and meaningful.",
    technologies: ["TypeScript", "Kotlin", "JavaScript", "CSS"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/Noorul-Quran",
    demo: "https://noorul-quran-iota.vercel.app/",
    accent: "#10b981",
  },
  {
    id: "2nd-year-lateral",
    name: "2nd Year Lateral",
    tagline: "Academic companion for 2nd year lateral entry students — resources, notes and study materials.",
    description:
      "A study companion app designed for 2nd year lateral entry engineering students. Organised subject-wise resources, notes and materials to help navigate the transition smoothly.",
    technologies: ["TypeScript", "React", "Vercel"],
    contribution: "Author and developer of the project.",
    status: "Open Source",
    github: "https://github.com/Tauseef666-ctrl/2nd-year-lateral",
    demo: "https://2nd-year-lateral.vercel.app/",
    accent: "#8b5cf6",
  },
  {
    id: "edupath-ai",
    name: "EduPath AI",
    tagline: "Adaptive AI learning agent that maps what you know to your target career and replans your learning path.",
    description:
      "EduPath is an adaptive AI learning agent that analyzes what a learner already knows, identifies the skills needed for a target career, creates a personalized learning journey, evaluates progress, and automatically replans the journey when it detects a weakness.",
    technologies: ["TypeScript", "JavaScript", "AI"],
    contribution: "Author and developer of the project.",
    status: "Live",
    github: "https://github.com/Tauseef666-ctrl/edupath-ai",
    demo: "https://edupath-ai-alpha.vercel.app/",
    accent: "#4ade80",
  },
  {
    id: "portfolio",
    name: "This Portfolio",
    tagline: "A cinematic, scroll-driven portfolio built as a continuous film — every section is an act.",
    description:
      "A scroll-driven cinematic portfolio built to feel like a film rather than a static page. Frame-sequence scrubbing, magnetic typography, a comet cursor and GSAP-powered acts present projects, certificates, skills and the learning journey as one continuous experience.",
    technologies: ["React", "TypeScript", "GSAP", "Lenis", "Framer Motion"],
    contribution: "Concept, design, development and motion design — all built by me.",
    status: "Published",
    github: "https://github.com/Tauseef666-ctrl/portfolio",
    demo: "https://tauseef-khan.is-a.dev/",
    accent: "#34d399",
  },
];

/* -------------------------------------------------------------------------- */
/*  SOFTWARE TESTING                                                          */
/* -------------------------------------------------------------------------- */

export const testingCapabilities = [
  "Functional Testing",
  "UI Testing",
  "Bug Identification",
  "Usability Testing",
  "Test Case Thinking",
  "User Experience Evaluation",
];

export const testingDemos = [
  { id: "b1", label: "Login flow", detail: "Password field accepted whitespace-only input." },
  { id: "b2", label: "Responsive layout", detail: "Button overlaps text below 360px width." },
  { id: "b3", label: "Empty state", detail: "No message shown when list is empty." },
  { id: "b4", label: "Form validation", detail: "Invalid email passed without a warning." },
  { id: "b5", label: "Navigation", detail: "Menu closes on outside click on mobile." },
];

/* -------------------------------------------------------------------------- */
/*  AI                                                                        */
/* -------------------------------------------------------------------------- */

export const aiInterests = [
  "AI Prompt Engineering",
  "AI-assisted Development",
  "Automation",
  "AI-powered Applications",
  "Experimentation with Emerging AI Tools",
];

/* -------------------------------------------------------------------------- */
/*  ABOUT                                                                     */
/* -------------------------------------------------------------------------- */

export const about = {
  bio: "Technology enthusiast focused on development, design, testing, AI, and experimentation.",
  interests: [
    "Learning new technologies",
    "Building digital projects",
    "Exploring AI",
    "Designing interfaces",
    "Testing applications",
    "Solving technical problems",
    "Experimenting with new ideas",
  ],
};

/* -------------------------------------------------------------------------- */
/*  JOURNEY — my learning path, not employment history.                       */
/* -------------------------------------------------------------------------- */

export const journey = [
  { stage: "Learning", note: "Starting the journey — picking up the fundamentals of technology and programming." },
  { stage: "Experimenting", note: "Trying new tools, languages and ideas to understand how things work." },
  { stage: "Building", note: "Turning ideas into real things — apps, websites and experiments." },
  { stage: "Testing", note: "Evaluating what I build, finding bugs and improving usability." },
  { stage: "Improving", note: "Refining skills, learning from mistakes and iterating on designs." },
  { stage: "Creating", note: "Combining everything to craft polished, functional digital experiences." },
];

/* -------------------------------------------------------------------------- */
/*  CERTIFICATES — real certificates only. Files live in public/certificates/. */
/* -------------------------------------------------------------------------- */

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  file: string;
  verify?: string;
  skills: string[];
  accent: string;
};

export const certificates: Certificate[] = [
  {
    id: "deloitte-cyber",
    title: "Cyber Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    file: "certificates/deloitte-cyber-job-simulation.pdf",
    skills: ["Cybersecurity"],
    accent: "#22d3ee",
  },
  {
    id: "deloitte-data",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    file: "certificates/deloitte-data-analytics-simulation.pdf",
    skills: ["Data Analysis", "Forensic Technology"],
    accent: "#8b5cf6",
  },
  {
    id: "deloitte-tech",
    title: "Technology Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    file: "certificates/deloitte-technology-job-simulation.pdf",
    skills: ["Coding Development"],
    accent: "#3b82f6",
  },
  {
    id: "ibm-generative-ai",
    title: "Generative AI in Action",
    issuer: "IBM SkillsBuild",
    date: "Aug 2026",
    file: "certificates/ibm-generative-ai-in-action.pdf",
    verify: "https://www.credly.com/badges/c5c7ee68-99d4-40a6-a233-5c41fb8ea740",
    skills: ["Generative AI"],
    accent: "#38bdf8",
  },
  {
    id: "ey-microsoft-ai",
    title: "AI Skills Passport",
    issuer: "EY & Microsoft",
    file: "certificates/ey-microsoft-ai-skills-passport.pdf",
    skills: ["Artificial Intelligence", "Employability"],
    accent: "#e879f9",
  },
  {
    id: "indeed-resume",
    title: "How to Make a Resume (With Examples)",
    issuer: "Indeed Career Guide · SkillsBuild",
    date: "Aug 2026",
    file: "certificates/indeed-resume-skillsbuild.pdf",
    skills: ["Career Skills"],
    accent: "#34d399",
  },
  {
    id: "digicoders",
    title: "Training Certificate",
    issuer: "DigiCoders",
    file: "certificates/digicoders-certificate.jpg",
    skills: [],
    accent: "#fbbf24",
  },
  {
    id: "ai-environmental",
    title: "Intersection of AI and Environmental Sustainability",
    issuer: "Course Certificate",
    file: "certificates/intersection-ai-environmental-sustainability.pdf",
    skills: ["Artificial Intelligence", "Sustainability"],
    accent: "#4ade80",
  },
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals — Foundations for Understanding AI",
    issuer: "Course Certificate",
    date: "Sep 2026",
    file: "certificates/ai-fundamentals-understanding-ai.pdf",
    skills: ["Artificial Intelligence"],
    accent: "#818cf8",
  },
  {
    id: "agentic-ai-hackathon",
    title: "Agentic AI Hackathon Participation",
    issuer: "Hackathon",
    date: "Sep 2026",
    file: "certificates/agentic-ai-hackathon-participation.png",
    skills: ["Agentic AI", "Artificial Intelligence"],
    accent: "#f59e0b",
  },
  {
    id: "green-skills",
    title: "Green Skills",
    issuer: "Course Certificate",
    file: "certificates/green-skills.pdf",
    skills: ["Sustainability"],
    accent: "#10b981",
  },
  {
    id: "ibm-bob-hackathon",
    title: "IBM Bob 2.0 Hackathon Participation",
    issuer: "IBM · Hackathon",
    date: "Oct 2026",
    file: "certificates/IBM Bob 2.0 hackathon-certificate.pdf",
    skills: ["AI Innovation", "Problem Solving", "Hackathon"],
    accent: "#60a5fa",
  },
];

/* -------------------------------------------------------------------------- */
/*  ACHIEVEMENTS — placeholder slots. Fill them in as you earn them.          */
/*  Never leave fabricated achievements in here.                              */
/* -------------------------------------------------------------------------- */

export const achievements = [
  {
    title: "Open Source Projects",
    hint: "20 projects published — NP Desktop, Trashpanda, Chrono Study, Noorul Quran, B.Sc Companion, CAT PREP, CyberSec Hub, Luna AI, EduPath AI and more.",
    filled: true,
  },
  {
    title: "Skill Milestones",
    hint: "TypeScript · JavaScript · Python · Java · Kotlin · Android · Web · Software testing · AI prompt engineering.",
    filled: true,
  },
  {
    title: "Certifications",
    hint: "12 certificates earned — IBM Generative AI, Deloitte job simulations, IBM Bob 2.0 Hackathon, EY & Microsoft AI Skills Passport, AI & Environmental Sustainability, Agentic AI Hackathon and more.",
    filled: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  CONTACT — leave empty until you add your real profiles.                   */
/*  Never put fake contact information in here.                               */
/* -------------------------------------------------------------------------- */

export const contact = {
  heading: "Let's Build Something",
  note: "Want to collaborate, share an idea, or just talk about technology? My inbox is open.",
  email: "tauseefbrh11@gmail.com",
  github: "https://github.com/Tauseef666-ctrl",
  linkedin: "", // e.g. "https://www.linkedin.com/in/yourname"
  socials: [] as { label: string; href: string }[],
};
