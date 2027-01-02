/**
 * Portfolio content.
 *
 * Everything factual lives here. Components should not contain project copy,
 * links, dates, or claims that belong to the person behind the site.
 */

export type ProjectStatus =
  | "Live"
  | "Open source"
  | "In development"
  | "Paused"
  | "Repository only";

export type ProjectLinks = {
  live?: string;
  code?: string;
  release?: string;
};

export type FeaturedProject = {
  id: string;
  name: string;
  category: string;
  year: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  built: string[];
  role: string;
  proof: string[];
  stack: string[];
  links: ProjectLinks;
  screenshot?: string;
  screenshotAlt?: string;
  screenshotPhone?: string;
  screenshotPhoneAlt?: string;
  theme?: "python";
  disclosure?: string;
};

export type ArchiveProject = {
  id: string;
  name: string;
  category: string;
  focus: "Web" | "Android" | "Desktop" | "Learning";
  status: ProjectStatus;
  note: string;
  details?: string;
  role?: string;
  proof?: string[];
  stack: string;
  links: ProjectLinks;
  auto?: boolean;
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
  role: "Web, Android & desktop developer",
  headline: "I build web, Android, and desktop products.",
  headlineAccent: "Then I test them until they hold up.",
  intro:
    "I'm Tauseef Khan, a 3rd-semester BTEUP Diploma CSE student in Bahraich. I build web, Android, and desktop products — and I keep the work public: live links, repositories, releases, and the tests behind them.",
  email: "tauseefbrh11@gmail.com",
  github: "https://github.com/Tauseef666-ctrl",
  linkedin: "https://www.linkedin.com/in/tauseef-khan-91a47142b",
  location: "Bahraich, Uttar Pradesh, India",
  availability: "Open to freelance work",
  url: "https://tauseef-khan.is-a.dev/",
};

export const education = {
  board: "BTEUP",
  credential: "Diploma in Computer Science & Engineering",
  semester: "3rd semester",
  entry: "Lateral entry",
  location: site.location,
};

export const capabilities = [
  {
    id: "full-stack",
    title: "Full-stack web",
    body:
      "React, Next.js, TypeScript, Node, and PHP sidecars. I build the interface, the API, and the data layer behind it.",
    proof: [
      { label: "EduPath AI", href: "#archive-edupath-ai" },
      { label: "Noorul Quran", href: "#featured-noorul-quran" },
      { label: "BTEUP CSE Hub", href: "#archive-2nd-year-lateral" },
    ],
  },
  {
    id: "native",
    title: "Android & desktop",
    body:
      "Kotlin, Compose, Java, and Room. I build native apps that work offline and feel at home on the device.",
    proof: [
      { label: "NP Desktop", href: "#archive-np-desktop" },
      { label: "Chrono Study", href: "#archive-chrono-study" },
      { label: "Trashpanda", href: "#archive-trashpanda" },
    ],
  },
  {
    id: "design",
    title: "Interface & product design",
    body:
      "Editorial layout, design systems, responsive behavior, and accessibility. I care about how the product reads, not just how it runs.",
    proof: [
      { label: "This portfolio", href: "#top" },
      { label: "NP Desktop", href: "#archive-np-desktop" },
      { label: "EduPath AI", href: "#archive-edupath-ai" },
    ],
  },
  {
    id: "quality",
    title: "Quality & testing",
    body:
      "Test-case thinking, functional and UI checks, release-readiness reviews, and CI-gated safety tests.",
    proof: [
      { label: "DevFlow AI", href: "#archive-devflow-ai" },
      { label: "Trashpanda", href: "#archive-trashpanda" },
      { label: "EduPath AI", href: "#archive-edupath-ai" },
    ],
  },
  {
    id: "ai",
    title: "AI & automation",
    body:
      "Agent workflows, prompt engineering, local models, and explainable AI. I use AI where it removes real work.",
    proof: [
      { label: "EduPath AI", href: "#archive-edupath-ai" },
      { label: "Luna AI", href: "https://github.com/Tauseef666-ctrl/luna-ai" },
      { label: "DevFlow AI", href: "#archive-devflow-ai" },
    ],
  },
];

export const languages = [
  {
    name: "TypeScript",
    note: "Interfaces, APIs, and full-stack apps. My default language for the web.",
    links: [
      { label: "EduPath AI", href: "#archive-edupath-ai" },
      { label: "Noorul Quran", href: "#featured-noorul-quran" },
      { label: "BTEUP CSE Hub", href: "#archive-2nd-year-lateral" },
      { label: "Space Research", href: "#featured-space-research" },
    ],
  },
  {
    name: "Kotlin",
    note: "Native Android and desktop apps with Compose, Room, and coroutines.",
    links: [
      { label: "NP Desktop", href: "#archive-np-desktop" },
      { label: "Trashpanda", href: "#archive-trashpanda" },
      { label: "Chrono Study", href: "#archive-chrono-study" },
    ],
  },
  {
    name: "Java",
    note: "Android fundamentals and the NewPipe core behind NP Desktop.",
    links: [
      { label: "NP Desktop", href: "#archive-np-desktop" },
      { label: "RopeTyper", href: "https://github.com/Tauseef666-ctrl/ropetyper" },
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
    ],
  },
  {
    name: "Python",
    note: "Static site generation, curriculum tooling, and browser-based Python.",
    links: [
      { label: "Cyber Journey", href: "#archive-cyber-journey" },
      { label: "Python Learn App", href: "https://github.com/Tauseef666-ctrl/python-learn-app" },
    ],
  },
  {
    name: "JavaScript",
    note: "Interactive logic, browser experiments, and the DevFlow analysis modules.",
    links: [
      { label: "DevFlow AI", href: "#archive-devflow-ai" },
      { label: "CSE Entrance Prep", href: "https://btech-prep.netlify.app/" },
      { label: "Ninja Slice", href: "https://fruitninja-by.netlify.app/" },
    ],
  },
  {
    name: "HTML & CSS",
    note: "The foundation: semantic structure, responsive layout, and the visual system you're reading.",
    links: [
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
      { label: "90 Days of Full-Stack", href: "#archive-90-days-full-stack" },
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
      "Published Python Learn App, RopeTyper, Evolve, and CyberSec Hub — four early projects in one month, from a gamified todo app to a 25-section cybersecurity course.",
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
      { label: "Space Research", href: "#featured-space-research" },
      { label: "Noorul Quran", href: "#featured-noorul-quran" },
    ],
  },
  {
    period: "Sep 2026",
    title: "Education platforms and agentic AI",
    body:
      "Built B.Sc Companion, CAT Command, and BTEUP CSE Hub, plus two hackathon builds: EduPath AI for the Agentic AI Hackathon 2026 and DevFlow AI for the IBM Bob 2.0 Hackathon.",
    links: [
      { label: "B.Sc Companion", href: "https://bsc-pi.vercel.app/" },
      { label: "BTEUP CSE Hub", href: "#archive-2nd-year-lateral" },
      { label: "EduPath AI", href: "#archive-edupath-ai" },
      { label: "DevFlow AI", href: "#archive-devflow-ai" },
    ],
  },
  {
    period: "Oct 2026",
    title: "Desktop and native systems",
    body:
      "Started NP Desktop, a Kotlin Multiplatform streaming client, and Chrono Study, a native Android study instrument.",
    links: [
      { label: "NP Desktop", href: "#archive-np-desktop" },
      { label: "Chrono Study", href: "#archive-chrono-study" },
    ],
  },
  {
    period: "Nov 2026",
    title: "Trashpanda and NP Desktop",
    body:
      "Published Trashpanda, a local-first Windows cleaner with 30 rules and an undo receipt, while continuing NP Desktop.",
    links: [
      { label: "Trashpanda", href: "#archive-trashpanda" },
      { label: "NP Desktop", href: "#archive-np-desktop" },
    ],
  },
  {
    period: "Dec 2026",
    title: "Curriculum and Cyber Journey",
    body:
      "Published the 90 Days of Full-Stack curriculum and Cyber Journey, refreshed CyberSec Hub and Space Research, and shipped NP Desktop v0.26.",
    links: [
      { label: "90 Days of Full-Stack", href: "#archive-90-days-full-stack" },
      { label: "Cyber Journey", href: "#archive-cyber-journey" },
      { label: "CyberSec Hub", href: "https://github.com/Tauseef666-ctrl/cybersec-hub" },
      { label: "Space Research", href: "#featured-space-research" },
    ],
  },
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
    file: "certificates/IBM%20Bob%202.0%20hackathon-certificate.pdf",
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
  {
    id: "ibm-precise-prompts",
    title: "Craft Precise Prompts for AI Models",
    issuer: "IBM SkillsBuild",
    date: "Jan 2027",
    type: "AI",
    file: "certificates/ibm-skillsbuild-craft-precise-prompts.pdf",
    verify: "https://www.credly.com/go/STQNVqHy",
    skills: ["Prompt Engineering", "AI"],
  },
];

export const services = [
  {
    step: "01",
    title: "Brief",
    body:
      "You send the problem, the audience, the deadline, and any existing links or assets. I ask the awkward questions early.",
    output: "A one-page brief and a straight answer on fit.",
  },
  {
    step: "02",
    title: "Scope",
    body:
      "We agree on the pages, states, devices, and what is explicitly out of scope. You get a fixed quote before any build starts.",
    output: "A written scope, timeline, and fixed price.",
  },
  {
    step: "03",
    title: "Build",
    body:
      "I design and build in the open, with a staging link you can check on your own phone. Feedback lands in short rounds, not a big reveal.",
    output: "A working staging site and short review rounds.",
  },
  {
    step: "04",
    title: "Test & hand over",
    body:
      "Keyboard paths, mobile widths, slow connections, metadata, and deployment get checked. You get the repository, the deploy notes, and a walkthrough.",
    output: "A production deploy, source, and handover notes.",
  },
];

export const contact = {
  heading: "Tell me what you're building.",
  note:
    "Email is the fastest way. Send the problem, the deadline, and any links. I'll reply with a scope and a quote — no invented prices on the page.",
  focus: [
    "Business sites and landing pages",
    "Portfolios and educational sites",
    "Small-business web apps",
    "Responsive redesigns and maintenance",
    "Android and desktop apps",
  ],
  replyNote: "Replies by email, usually within a day.",
};
