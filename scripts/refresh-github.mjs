#!/usr/bin/env node
/**
 * Refresh the public GitHub snapshot used by the portfolio.
 *
 * The site never calls the GitHub API in the browser. This script runs daily
 * in GitHub Actions and commits data/github.json when something changes.
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "data/github.json");
const login = "Tauseef666-ctrl";
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "tauseef-portfolio-refresh",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const blocked = new Set(["ig-media", "Tauseef666-ctrl", "register"]);
const allowedEvents = new Set(["PushEvent", "ReleaseEvent", "CreateEvent"]);

async function get(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} for ${path}`);
  }
  return response.json();
}

function repoSummary(repo) {
  return {
    name: repo.name,
    description: repo.description ?? "",
    language: repo.language ?? "",
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    fork: repo.fork,
    archived: repo.archived,
    homepage: repo.homepage ?? "",
    htmlUrl: repo.html_url,
    pushedAt: repo.pushed_at,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
    topics: repo.topics ?? [],
  };
}

function eventCommit(event) {
  const commit = event.payload?.commits?.at(-1);
  if (!commit) return null;
  return {
    sha: commit.sha.slice(0, 7),
    message: commit.message.split("\n")[0],
    repo: event.repo.name.split("/").at(-1),
    repoUrl: `https://github.com/${event.repo.name}`,
    url: `https://github.com/${event.repo.name}/commit/${commit.sha}`,
    date: event.created_at,
  };
}

const [user, repos, events] = await Promise.all([
  get(`/users/${login}`),
  get(`/users/${login}/repos?per_page=100&sort=pushed`),
  get(`/users/${login}/events/public?per_page=50`),
]);

const summaries = repos.map(repoSummary);
const originals = summaries.filter((repo) => !repo.fork);
const projectRepos = originals.filter(
  (repo) => !blocked.has(repo.name) && !repo.archived,
);

const eventCommits = events
  .filter((event) => allowedEvents.has(event.type))
  .map((event) =>
    event.type === "PushEvent"
      ? eventCommit(event)
      : {
          sha: event.payload?.release?.tag_name ?? "",
          message:
            event.type === "ReleaseEvent"
              ? `Released ${event.payload?.release?.name ?? event.payload?.release?.tag_name ?? ""}`
              : `Created ${event.payload?.ref_type ?? "repository"} ${event.payload?.ref ?? ""}`.trim(),
          repo: event.repo.name.split("/").at(-1),
          repoUrl: `https://github.com/${event.repo.name}`,
          url: `https://github.com/${event.repo.name}`,
          date: event.created_at,
        },
  )
  .filter((item) => item && item.message);

// Events only cover the last 90 days and can be sparse. Pull the latest
// commit from each public project repo so the build log always has substance.
const repoCommits = await Promise.all(
  projectRepos.map(async (repo) => {
    try {
      const commits = await get(
        `/repos/${login}/${repo.name}/commits?per_page=1`,
      );
      const commit = commits[0];
      if (!commit) return null;
      return {
        sha: commit.sha.slice(0, 7),
        message: commit.commit.message.split("\n")[0],
        repo: repo.name,
        repoUrl: repo.htmlUrl,
        url: commit.html_url,
        date: commit.commit.author?.date ?? commit.commit.committer?.date,
      };
    } catch {
      return null;
    }
  }),
);

const latestCommits = [...repoCommits, ...eventCommits]
  .filter(Boolean)
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .filter(
    (commit, index, list) =>
      list.findIndex(
        (item) => item.repo === commit.repo && item.sha === commit.sha,
      ) === index,
  )
  .slice(0, 10);

const snapshot = {
  generatedAt: new Date().toISOString(),
  user: {
    login: user.login,
    name: user.name,
    bio: user.bio,
    location: user.location,
    blog: user.blog,
    followers: user.followers,
    publicRepos: user.public_repos,
    createdAt: user.created_at,
    htmlUrl: user.html_url,
  },
  totals: {
    publicRepos: summaries.length,
    originalRepos: originals.length,
    projectRepos: projectRepos.length,
  },
  repos: summaries,
  latestCommits,
};

await mkdir(dirname(output), { recursive: true });
await writeFile(output, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(
  `Wrote ${output}: ${snapshot.totals.publicRepos} public, ${snapshot.totals.originalRepos} original, ${latestCommits.length} recent events.`,
);
