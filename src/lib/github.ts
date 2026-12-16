import raw from "../../data/github.json";
import type { ArchiveProject } from "../data/profile";

type GithubRepo = {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  homepage: string;
  htmlUrl: string;
  pushedAt: string;
  createdAt: string;
  updatedAt: string;
  topics: string[];
};

type GithubCommit = {
  sha: string;
  message: string;
  repo: string;
  repoUrl: string;
  url: string;
  date: string;
};

export type GithubSnapshot = {
  generatedAt: string;
  user: {
    login: string;
    name: string | null;
    bio: string | null;
    location: string | null;
    blog: string;
    followers: number;
    publicRepos: number;
    createdAt: string;
    htmlUrl: string;
  };
  totals: {
    publicRepos: number;
    originalRepos: number;
    projectRepos: number;
  };
  repos: GithubRepo[];
  latestCommits: GithubCommit[];
};

export const github = raw as GithubSnapshot;

const curatedRepos = new Set([
  "portfolio",
  "PLANET-RESEARCH",
  "cybersec-hub",
  "NP-Desktop",
  "cyber-journey",
  "90-days-of-full-stack-developer",
  "edupath-ai",
  "Trashpanda",
  "2nd-year-lateral",
  "Noorul-Quran",
  "Chrono-study",
  "ibm-bob-devflow",
  "luna-ai",
  "CAT-PREP",
  "bsc-companion",
  "btech-prep",
  "evolve",
  "ropetyper",
  "python-learn-app",
]);

const hiddenRepos = new Set(["ig-media", "Tauseef666-ctrl", "register"]);

function focusFor(repo: GithubRepo): ArchiveProject["focus"] {
  if (/kotlin|java|android/i.test(`${repo.language} ${repo.topics.join(" ")}`)) {
    return "Android";
  }
  if (/desktop|windows|electron|tauri/i.test(`${repo.description} ${repo.topics.join(" ")}`)) {
    return "Desktop";
  }
  if (/learn|course|study|education/i.test(`${repo.description} ${repo.topics.join(" ")}`)) {
    return "Learning";
  }
  return "Web";
}

/** Public repos that are not already hand-curated. Auto-listed, never featured. */
export const autoProjects: ArchiveProject[] = github.repos
  .filter(
    (repo) =>
      !repo.fork &&
      !repo.archived &&
      !curatedRepos.has(repo.name) &&
      !hiddenRepos.has(repo.name),
  )
  .map((repo) => ({
    id: repo.name.toLowerCase(),
    name: repo.name,
    category: "GitHub repository",
    focus: focusFor(repo),
    status: "Open source" as const,
    note: repo.description || "Public repository. No description added yet.",
    stack: repo.language || "Code",
    links: { code: repo.htmlUrl },
    auto: true,
  }));

export const latestCommits = github.latestCommits
  .filter((commit) => !commit.message.startsWith("Created branch"))
  .slice(0, 6);
