/**
 * Portfolio content.
 *
 * Everything factual lives here. Components should not contain project copy,
 * links, dates, or claims that belong to the person behind the site.
 */

export type ProjectStatus = "Live" | "Open source" | "In development" | "Repository only";

export type ProjectLinks = {
  live?: string;
  code?: string;
  release?: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  year: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  role: string;
  proof: string[];
  stack: string[];
  links: ProjectLinks;
  cover?: string;
  coverAlt?: string;
  coverTheme?: "trashpanda" | "chrono";
  layout: "feature" | "reverse" | "half";
};

export type SupportingProject = {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  note: string;
  stack: string;
  links: ProjectLinks;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  type: "AI" | "Simulation" | "Hackathon" | "Learning";
  file: string;
  verify?: string;
  skills: string[];
};

export const site = {
  name: "Tauseef Khan",
  role: "Full-stack developer, designer, and software tester",
  headline: "I build web, Android, and desktop products.",
  headlineAccent: "Then I test them until they hold up.",
  intro:
    "I'm Tauseef Khan, a full-stack developer and designer. I've built 20+ projects across React, Kotlin, and Python — including an open-source streaming client, an AI release-readiness tool, and learning platforms used by students.",
  email: "tauseefbrh11@gmail.com",
  github: "https://github.com/Tauseef666-ctrl",
  url: "https://tauseef-khan.is-a.dev/",
  current: [
    {
      name: "NP Desktop",
      note: "Open-source streaming client",
      href: "#project-np-desktop",
    },
    {
      name: "EduPath AI",
      note: "Adaptive learning agent",
      href: "#project-edupath-ai",
    },
    {
      name: "Trashpanda",
      note: "Windows cleaner",
      href: "#project-trashpanda",
    },
    {
      name: "Chrono Study",
      note: "Android study instrument",
      href: "#project-chrono-study",
    },
  ],
  stats: [
    { value: "25", label: "public repositories" },
    { value: "20+", label: "projects built" },
    { value: "6", label: "primary languages" },
    { value: "12", label: "certificates" },
  ],
};

export const projects: Project[] = [
  {
    id: "np-desktop",
    name: "NP Desktop",
    category: "Open-source streaming client",
    year: "2026",
    status: "Open source",
    summary:
      "A free streaming client for Windows, Linux, and Android TV — no ads, no account, no tracking.",
    description:
      "Built as a rebuilt fork of NewPipe, NP Desktop carries the player to desktop and TV with Kotlin Multiplatform and Compose. An in-process SABR relay bridges YouTube's streaming protocol to libVLC. Subscriptions, history, and playback state stay on your machine.",
    role:
      "Maintainer of the desktop and TV fork — Compose UI, SABR relay integration, packaging, and releases. Built on NewPipe and a PipePipeExtractor fork.",
    proof: ["Windows · Linux · Android TV", "In-process SABR relay", "v0.26.0 · five packages"],
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "libVLC", "Android TV"],
    links: {
      live: "https://tauseef666-ctrl.github.io/NP-Desktop/",
      code: "https://github.com/Tauseef666-ctrl/NP-Desktop",
      release: "https://github.com/Tauseef666-ctrl/NP-Desktop/releases",
    },
    cover: "projects/np-desktop.webp",
    coverAlt: "NP Desktop landing page with app screenshots and download buttons",
    layout: "feature",
  },
  {
    id: "devflow-ai",
    name: "DevFlow AI",
    category: "AI release-readiness assistant",
    year: "2026",
    status: "Live",
    summary:
      "Turns a seven-step release checklist into one workflow with a prioritized action plan.",
    description:
      "Built for the IBM Bob 2.0 Hackathon. Five analysis modules — code health, tests, documentation, configuration, and build readiness — run in sequence. Findings are deduplicated, severity-ranked, and turned into a Release Readiness Report. A full run returns 21 findings in about 700 ms and reports real command timings.",
    role:
      "Team lead on a two-person hackathon build — architecture, analysis engine, IBM Bob workflow, integration, and final review. Frontend UI with Hifza Irfan.",
    proof: ["5 analysis modules", "21 findings in ~700 ms", "Prioritized action plan"],
    stack: ["Node.js", "Express", "React 18", "Vite", "IBM Bob"],
    links: {
      live: "https://ibm-bob-devflow-tauseef666-ctrls-projects.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/ibm-bob-devflow",
    },
    cover: "projects/devflow-ai.webp",
    coverAlt:
      "Dark DevFlow AI cover reading “Release readiness, without the checklist” beside a dashboard preview",
    layout: "reverse",
  },
  {
    id: "trashpanda",
    name: "Trashpanda",
    category: "Windows system cleaner",
    year: "2026",
    status: "Open source",
    summary:
      "A local-first cleaner for the AI-agent era — explains every item, risk-codes it, and deletes only what you approve.",
    description:
      "Trashpanda targets what Windows Storage Sense ignores: AI-agent session databases, duplicate CLI installs, npm/Gradle/pip caches, bundled browsers, and stale build outputs. Scans are read-only by default. Deletions go to the Recycle Bin with a receipt you can undo.",
    role:
      "Author and developer — product design, Kotlin engine, Compose Desktop UI, and safety tests.",
    proof: ["30 cleanup rules", "Recycle Bin + undo receipt", "CI-gated safety tests"],
    stack: ["Kotlin", "Compose Desktop", "Windows"],
    links: {
      code: "https://github.com/Tauseef666-ctrl/Trashpanda",
      release: "https://github.com/Tauseef666-ctrl/Trashpanda/releases",
    },
    coverTheme: "trashpanda",
    layout: "half",
  },
  {
    id: "chrono-study",
    name: "Chrono Study",
    category: "Android study instrument",
    year: "2026",
    status: "In development",
    summary:
      "A focus timer, desk clock, planner, and analytics app that turns study sessions into a persistent record.",
    description:
      "Chrono Study turns an Android phone into a distraction-free study instrument: a landscape clock and screensaver on the desk, and a complete study system when picked up. Subjects, chapters, Pomodoro and custom timers, a daily planner, analytics, and exam prep run offline against a local Room database.",
    role: "Author and developer — concept, design, and native Android implementation.",
    proof: ["Offline-first", "Pomodoro + custom timers", "Local analytics"],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room"],
    links: {
      code: "https://github.com/Tauseef666-ctrl/Chrono-study",
      release: "https://github.com/Tauseef666-ctrl/Chrono-study/releases",
    },
    coverTheme: "chrono",
    layout: "reverse",
  },
  {
    id: "space-research",
    name: "Space Research Platform",
    category: "Interactive 3D web platform",
    year: "2026",
    status: "Live",
    summary:
      "Explore the solar system, exoplanets, and NASA research data in an interactive 3D environment.",
    description:
      "A React and Three.js platform for exploring space data. Fly through the solar system, inspect planets and exoplanets, and browse research data in a visual interface built for curiosity.",
    role: "Concept, design, and development.",
    proof: ["Interactive 3D solar system", "NASA research data", "Live web app"],
    stack: ["TypeScript", "React", "Three.js"],
    links: {
      live: "https://planet-research.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/PLANET-RESEARCH",
    },
    cover: "projects/space-research.webp",
    coverAlt: "Dark Space Research Platform cover reading “The universe, up close.” beside an image of Saturn",
    layout: "half",
  },
  {
    id: "edupath-ai",
    name: "EduPath AI",
    category: "Adaptive learning agent",
    year: "2026",
    status: "Live",
    summary:
      "An explainable learning-path agent that evaluates evidence and replans the journey when a learner struggles.",
    description:
      "EduPath builds a learner profile, compares it with a target role, and computes prioritized skill gaps. A week-by-week roadmap is assessed through real checkpoints; when the evidence shows a weak concept, the system proposes a revised path and shows exactly why. The learner accepts or rejects every change.",
    role:
      "Author and developer — eight-agent pipeline, adaptive UX, and full-stack implementation. Built for the Agentic AI Hackathon 2026.",
    proof: ["8-agent pipeline", "Evidence-based replanning", "Explainable answers"],
    stack: ["Next.js 16", "React 19", "TypeScript", "PHP sidecar"],
    links: {
      live: "https://edupath-ai-alpha.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/edupath-ai",
    },
    cover: "projects/edupath-ai.webp",
    coverAlt: "EduPath AI landing page with an adaptive learning path explanation",
    layout: "reverse",
  },
];

export const newProjects: Project[] = [
  {
    id: "cyber-journey",
    name: "Cyber Journey",
    category: "Learning · Cybersecurity",
    year: "2026",
    status: "Live",
    summary:
      "A 90-day cybersecurity field manual with lessons, labs, cheatsheets, and a local progress tracker.",
    description:
      "A structured learning space for cybersecurity fundamentals. Ten modules cover networking, Security+, Linux, Python, traffic analysis, Git, ELK, cloud, and ethical hacking, with a MiniSOC capstone at the end.",
    role: "Author, curriculum designer, and developer.",
    proof: ["10 modules", "90 core days", "MiniSOC capstone"],
    stack: ["Python", "Markdown", "GitHub Pages"],
    links: {
      live: "https://tauseef666-ctrl.github.io/cyber-journey/",
      code: "https://github.com/Tauseef666-ctrl/cyber-journey",
    },
    cover: "projects/cyber-journey.webp",
    coverAlt: "Cyber Journey landing page with a dark green study interface and module index",
    layout: "half",
  },
  {
    id: "90-days-full-stack",
    name: "90 Days of Full-Stack",
    category: "Curriculum · Full-stack",
    year: "2026",
    status: "Live",
    summary:
      "A 90-day full-stack curriculum from semantic HTML to a deployed, tested application.",
    description:
      "A complete, honest learning plan covering TypeScript, React 19, Next.js 16, Node, PostgreSQL, testing, security, Docker, and CI/CD — with daily lessons, project briefs, cheatsheets, and interview prep.",
    role: "Author, curriculum designer, and site builder.",
    proof: ["13 weeks", "3 portfolio projects", "Interview prep"],
    stack: ["Astro", "TypeScript", "Markdown"],
    links: {
      live: "https://tauseef666-ctrl.github.io/90-days-of-full-stack-developer/",
      code: "https://github.com/Tauseef666-ctrl/90-days-of-full-stack-developer",
    },
    cover: "projects/90-days-full-stack.webp",
    coverAlt: "90 Days of Full-Stack curriculum landing page with a serif headline and progress grid",
    layout: "half",
  },
  {
    id: "noorul-quran",
    name: "Noorul Quran",
    category: "Web app · Quran",
    year: "2026",
    status: "Live",
    summary:
      "A complete Quran web app with Arabic text, translation, and audio recitation — plus a native Android build.",
    description:
      "A reading and listening experience built around clarity and calm. All 114 surahs, multiple translations and tafsirs, audio playback, notes, bookmarks, and reading plans — offline-first on the web and on Android.",
    role:
      "Author and developer — product design, React frontend, offline data, and the native Kotlin/Compose Android app.",
    proof: ["114 surahs", "Offline-first", "Native Android app"],
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Kotlin · Compose"],
    links: {
      live: "https://noorul-quran-iota.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/Noorul-Quran",
    },
    cover: "projects/noorul-quran.webp",
    coverAlt: "Noorul Quran web app with a reading interface and Arabic text",
    layout: "half",
  },
  {
    id: "2nd-year-lateral",
    name: "2nd Year Lateral",
    category: "Study hub · BTEUP",
    year: "2026",
    status: "Live",
    summary:
      "A BTEUP CSE study hub mapping the official syllabus to videos, notes, labs, and quizzes.",
    description:
      "A study hub for BTEUP lateral-entry CSE students. The official Foundation and Semester 3–6 syllabus is mapped to click-to-play videos, chapter notes with PDF export, labs, previous-year papers, and quizzes.",
    role: "Author and developer — information architecture, design, and implementation.",
    proof: ["Semesters 3–6", "PDF notes", "Labs and quizzes"],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: {
      live: "https://2nd-year-lateral.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/2nd-year-lateral",
    },
    cover: "projects/2nd-year-lateral.webp",
    coverAlt: "2nd Year Lateral BTEUP study hub with syllabus navigation and study resources",
    layout: "half",
  },
];

export const supportingProjects: SupportingProject[] = [
  {
    id: "cybersec-hub",
    name: "CyberSec Hub",
    category: "Android · Cybersecurity",
    status: "Open source",
    note: "25 modules, 200 quiz questions, and a sandboxed terminal in an offline Android app.",
    stack: "HTML · JavaScript · Java",
    links: {
      live: "https://cybersec-hub-website.netlify.app/",
      code: "https://github.com/Tauseef666-ctrl/cybersec-hub",
    },
  },
  {
    id: "python-learn-app",
    name: "Python Learn App",
    category: "Web · Learning",
    status: "Open source",
    note: "23 chapters, real Python execution, gamification, and an offline PWA build.",
    stack: "TypeScript · Pyodide · Capacitor",
    links: {
      code: "https://github.com/Tauseef666-ctrl/python-learn-app",
    },
  },
  {
    id: "evolve",
    name: "Evolve",
    category: "Android · Productivity",
    status: "Open source",
    note: "A gamified todo app with goals, XP, and levels.",
    stack: "Kotlin · Android",
    links: {
      code: "https://github.com/Tauseef666-ctrl/evolve",
    },
  },
  {
    id: "ropetyper",
    name: "RopeTyper",
    category: "Android · Game",
    status: "Open source",
    note: "A typing game for WPM and accuracy across difficulty levels.",
    stack: "Java · Android",
    links: {
      code: "https://github.com/Tauseef666-ctrl/ropetyper",
    },
  },
  {
    id: "luna-ai",
    name: "Luna AI",
    category: "Desktop · AI",
    status: "Open source",
    note: "An offline-first Windows AI companion with voice, memory, and local Ollama models.",
    stack: "Electron · TypeScript · Ollama",
    links: {
      code: "https://github.com/Tauseef666-ctrl/luna-ai",
    },
  },
  {
    id: "cat-prep",
    name: "CAT PREP",
    category: "Web · Exam prep",
    status: "Repository only",
    note: "A CAT practice platform; the previous demo is currently offline.",
    stack: "TypeScript · React",
    links: {
      code: "https://github.com/Tauseef666-ctrl/CAT-PREP",
    },
  },
  {
    id: "bsc-companion",
    name: "B.Sc Companion",
    category: "Web · Learning",
    status: "Live",
    note: "A mobile-first B.Sc study companion with notes and progress tracking.",
    stack: "Next.js · TypeScript",
    links: {
      live: "https://bsc-pi.vercel.app/",
      code: "https://github.com/Tauseef666-ctrl/bsc-companion",
    },
  },
  {
    id: "btech-prep",
    name: "CSE Entrance Prep",
    category: "Web · Learning",
    status: "Live",
    note: "An offline-first study tracker for CSE entrance preparation.",
    stack: "JavaScript · HTML · CSS",
    links: {
      live: "https://btech-prep.netlify.app/",
      code: "https://github.com/Tauseef666-ctrl/btech-prep",
    },
  },
  {
    id: "t2s",
    name: "T2S Study Together",
    category: "Mobile · Learning",
    status: "In development",
    note: "A group study app with quizzes, shared notes, AI chat, and a focus timer.",
    stack: "React Native · Expo",
    links: {},
  },
  {
    id: "ecoscore",
    name: "EcoScore",
    category: "Web · Learning",
    status: "Live",
    note: "A CBSE Class 12 Economics learning platform for concepts and revision.",
    stack: "React · Next.js",
    links: {
      live: "https://economics-beta.vercel.app/",
    },
  },
  {
    id: "ninja-slice",
    name: "Ninja Slice",
    category: "Web · Experiment",
    status: "Live",
    note: "A browser fruit game controlled by webcam hand tracking.",
    stack: "JavaScript · MediaPipe",
    links: {
      live: "https://fruitninja-by.netlify.app/",
    },
  },
  {
    id: "portfolio",
    name: "This Portfolio",
    category: "Web · Portfolio",
    status: "Live",
    note: "The editorial portfolio you're reading — React, TypeScript, and hand-written CSS.",
    stack: "React · TypeScript · Vite",
    links: {
      live: "https://tauseef-khan.is-a.dev/",
      code: "https://github.com/Tauseef666-ctrl/portfolio",
    },
  },
];

export const capabilities = [
  {
    id: "full-stack",
    title: "Full-stack web",
    body:
      "React, Next.js, TypeScript, Node, and PHP sidecars. I build the interface, the API, and the data layer behind it.",
    proof: [
      { label: "EduPath AI", href: "#project-edupath-ai" },
      { label: "Noorul Quran", href: "#new-noorul-quran" },
      { label: "2nd Year Lateral", href: "#new-2nd-year-lateral" },
    ],
  },
  {
    id: "native",
    title: "Android & desktop",
    body:
      "Kotlin, Compose, Java, and Room. I build native apps that work offline and feel at home on the device.",
    proof: [
      { label: "NP Desktop", href: "#project-np-desktop" },
      { label: "Chrono Study", href: "#project-chrono-study" },
      { label: "Trashpanda", href: "#project-trashpanda" },
    ],
  },
  {
    id: "design",
    title: "Interface & product design",
    body:
      "Editorial layout, design systems, responsive behavior, and accessibility. I care about how the product reads, not just how it runs.",
    proof: [
      { label: "This portfolio", href: "#top" },
      { label: "NP Desktop", href: "#project-np-desktop" },
      { label: "EduPath AI", href: "#project-edupath-ai" },
    ],
  },
  {
    id: "quality",
    title: "Quality & testing",
    body:
      "Test-case thinking, functional and UI checks, release-readiness reviews, and CI-gated safety tests.",
    proof: [
      { label: "DevFlow AI", href: "#project-devflow-ai" },
      { label: "Trashpanda", href: "#project-trashpanda" },
      { label: "EduPath AI", href: "#project-edupath-ai" },
    ],
  },
  {
    id: "ai",
    title: "AI & automation",
    body:
      "Agent workflows, prompt engineering, local models, and explainable AI. I use AI where it removes real work.",
    proof: [
      { label: "EduPath AI", href: "#project-edupath-ai" },
      { label: "Luna AI", href: "https://github.com/Tauseef666-ctrl/luna-ai" },
      { label: "DevFlow AI", href: "#project-devflow-ai" },
    ],
  },
];

export const languages = [
  {
    name: "TypeScript",
    note: "Interfaces, APIs, and full-stack apps. My default language for the web.",
    links: [
      { label: "EduPath AI", href: "#project-edupath-ai" },
      { label: "Noorul Quran", href: "#new-noorul-quran" },
      { label: "2nd Year Lateral", href: "#new-2nd-year-lateral" },
      { label: "Space Research", href: "#project-space-research" },
    ],
  },
  {
    name: "Kotlin",
    note: "Native Android and desktop apps with Compose, Room, and coroutines.",
    links: [
      { label: "NP Desktop", href: "#project-np-desktop" },
      { label: "Trashpanda", href: "#project-trashpanda" },
      { label: "Chrono Study", href: "#project-chrono-study" },
    ],
  },
  {
    name: "Java",
    note: "Android fundamentals and the NewPipe core behind NP Desktop.",
    links: [
      { label: "NP Desktop", href: "#project-np-desktop" },
      { label: "RopeTyper", href: "https://github.com/Tauseef666-ctrl/ropetyper" },
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
    ],
  },
  {
    name: "Python",
    note: "Static site generation, curriculum tooling, and browser-based Python.",
    links: [
      { label: "Cyber Journey", href: "#new-cyber-journey" },
      { label: "Python Learn App", href: "https://github.com/Tauseef666-ctrl/python-learn-app" },
    ],
  },
  {
    name: "JavaScript",
    note: "Interactive logic, browser experiments, and the DevFlow analysis modules.",
    links: [
      { label: "DevFlow AI", href: "#project-devflow-ai" },
      { label: "CSE Entrance Prep", href: "https://btech-prep.netlify.app/" },
      { label: "Ninja Slice", href: "https://fruitninja-by.netlify.app/" },
    ],
  },
  {
    name: "HTML & CSS",
    note: "The foundation: semantic structure, responsive layout, and the visual system you're reading.",
    links: [
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
      { label: "90 Days of Full-Stack", href: "#new-90-days-full-stack" },
      { label: "This portfolio", href: "#top" },
    ],
  },
];

export const toolkit = [
  {
    group: "Frameworks & UI",
    items: ["React", "Next.js 16", "Tailwind CSS", "Astro", "React Native", "Expo", "Compose"],
  },
  {
    group: "Android & desktop",
    items: [
      "Kotlin Multiplatform",
      "Jetpack Compose",
      "Compose Desktop",
      "Room",
      "libVLC",
      "Android TV",
    ],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "Express", "PHP 8", "SQLite", "REST APIs"],
  },
  {
    group: "AI, media & 3D",
    items: ["Ollama", "MediaPipe", "Three.js", "Pyodide", "Capacitor", "Electron"],
  },
  {
    group: "Ship & quality",
    items: ["Git", "GitHub Actions", "Vercel", "Netlify", "CI/CD", "Functional testing"],
  },
];

export const buildLog = [
  {
    period: "Jul 2026",
    title: "First projects, in public",
    body:
      "Published Python Learn App, RopeTyper, Evolve, and CyberSec Hub — four early projects in one month, from a gamified todo app to a 25-module cybersecurity course.",
    links: [
      { label: "Python Learn App", href: "https://github.com/Tauseef666-ctrl/python-learn-app" },
      { label: "RopeTyper", href: "https://github.com/Tauseef666-ctrl/ropetyper" },
      { label: "Evolve", href: "https://github.com/Tauseef666-ctrl/evolve" },
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
    ],
  },
  {
    period: "Aug 2026",
    title: "AI, 3D, and a Quran app",
    body:
      "Moved into AI and visual web work with Luna AI, the Space Research Platform, and Noorul Quran. The first version of this portfolio was published the same month.",
    links: [
      { label: "Luna AI", href: "https://github.com/Tauseef666-ctrl/luna-ai" },
      { label: "Space Research", href: "#project-space-research" },
      { label: "Noorul Quran", href: "#new-noorul-quran" },
    ],
  },
  {
    period: "Sep 2026",
    title: "Education platforms and agentic AI",
    body:
      "Built B.Sc Companion, CAT PREP, 2nd Year Lateral, EduPath AI, and DevFlow AI for the IBM Bob 2.0 Hackathon.",
    links: [
      { label: "B.Sc Companion", href: "https://bsc-pi.vercel.app/" },
      { label: "2nd Year Lateral", href: "#new-2nd-year-lateral" },
      { label: "EduPath AI", href: "#project-edupath-ai" },
      { label: "DevFlow AI", href: "#project-devflow-ai" },
    ],
  },
  {
    period: "Oct 2026",
    title: "Desktop and native systems",
    body:
      "Started NP Desktop, a Kotlin Multiplatform streaming client, and Chrono Study, a native Android study instrument.",
    links: [
      { label: "NP Desktop", href: "#project-np-desktop" },
      { label: "Chrono Study", href: "#project-chrono-study" },
    ],
  },
  {
    period: "Nov 2026",
    title: "Trashpanda and NP Desktop",
    body:
      "Published Trashpanda, a local-first Windows cleaner with 30 rules and an undo receipt, while continuing NP Desktop.",
    links: [
      { label: "Trashpanda", href: "#project-trashpanda" },
      { label: "NP Desktop", href: "#project-np-desktop" },
    ],
  },
  {
    period: "Dec 2026",
    title: "Curriculum and Cyber Journey",
    body:
      "Published the 90 Days of Full-Stack curriculum and Cyber Journey, refreshed CyberSec Hub and Space Research, and shipped NP Desktop v0.26.",
    links: [
      { label: "90 Days of Full-Stack", href: "#new-90-days-full-stack" },
      { label: "Cyber Journey", href: "#new-cyber-journey" },
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
      { label: "Space Research", href: "#project-space-research" },
    ],
  },
];

export const buildStats = [
  { value: "25", label: "public repositories" },
  { value: "20+", label: "projects built" },
  { value: "6", label: "primary languages" },
  { value: "12", label: "certificates" },
  { value: "2", label: "hackathons" },
  { value: "3", label: "Deloitte simulations" },
];

export const certificates: Certificate[] = [
  {
    id: "ibm-generative-ai",
    title: "Generative AI in Action",
    issuer: "IBM SkillsBuild",
    date: "Aug 2026",
    type: "AI",
    file: "certificates/ibm-generative-ai-in-action.pdf",
    verify: "https://www.credly.com/badges/c5c7ee68-99d4-40a6-a233-5c41fb8ea740",
    skills: ["Generative AI"],
  },
  {
    id: "ey-microsoft-ai",
    title: "AI Skills Passport",
    issuer: "EY & Microsoft",
    type: "AI",
    file: "certificates/ey-microsoft-ai-skills-passport.pdf",
    skills: ["Artificial Intelligence", "Employability"],
  },
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals — Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    date: "Sep 2026",
    type: "AI",
    file: "certificates/ai-fundamentals-understanding-ai.pdf",
    verify: "https://www.credly.com/go/vV45u2ze",
    skills: ["Artificial Intelligence"],
  },
  {
    id: "ai-environmental",
    title: "Intersection of AI and Environmental Sustainability",
    issuer: "EY & Microsoft",
    date: "Aug 2026",
    type: "AI",
    file: "certificates/intersection-ai-environmental-sustainability.pdf",
    skills: ["Artificial Intelligence", "Sustainability"],
  },
  {
    id: "deloitte-cyber",
    title: "Cyber Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    type: "Simulation",
    file: "certificates/deloitte-cyber-job-simulation.pdf",
    skills: ["Cybersecurity"],
  },
  {
    id: "deloitte-data",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    type: "Simulation",
    file: "certificates/deloitte-data-analytics-simulation.pdf",
    skills: ["Data Analysis", "Forensic Technology"],
  },
  {
    id: "deloitte-tech",
    title: "Technology Job Simulation",
    issuer: "Deloitte · Forage",
    date: "Jun 2026",
    type: "Simulation",
    file: "certificates/deloitte-technology-job-simulation.pdf",
    skills: ["Coding Development"],
  },
  {
    id: "ibm-bob-hackathon",
    title: "IBM Bob 2.0 Hackathon Participation",
    issuer: "IBM · Hackathon",
    date: "Sep 2026",
    type: "Hackathon",
    file: "certificates/IBM Bob 2.0 hackathon-certificate.pdf",
    skills: ["AI Innovation", "Problem Solving", "Hackathon"],
  },
  {
    id: "agentic-ai-hackathon",
    title: "Agentic AI Hackathon Participation",
    issuer: "Hackathon",
    date: "Sep 2026",
    type: "Hackathon",
    file: "certificates/agentic-ai-hackathon-participation.png",
    skills: ["Agentic AI", "Artificial Intelligence"],
  },
  {
    id: "indeed-resume",
    title: "How to Make a Resume (With Examples)",
    issuer: "Indeed Career Guide · SkillsBuild",
    date: "Aug 2026",
    type: "Learning",
    file: "certificates/indeed-resume-skillsbuild.pdf",
    skills: ["Career Skills"],
  },
  {
    id: "digicoders",
    title: "Training Certificate",
    issuer: "DigiCoders",
    type: "Learning",
    file: "certificates/digicoders-certificate.jpg",
    skills: [],
  },
  {
    id: "green-skills",
    title: "Green Skills Passport",
    issuer: "EY & Microsoft",
    date: "Sep 2026",
    type: "Learning",
    file: "certificates/green-skills.pdf",
    skills: ["Sustainability"],
  },
];

export const contact = {
  heading: "Let's build something that holds up.",
  note:
    "The fastest way to reach me is email. Tell me what you're building, what the role looks like, or which piece of work you'd like to talk through.",
  focus: [
    "Full-stack web products",
    "Android and desktop apps",
    "Interface design and front-end",
    "Release testing and quality",
  ],
  replyNote: "Replies by email.",
};
