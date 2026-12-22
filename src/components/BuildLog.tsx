import type { CSSProperties } from "react";
import { buildLog, certificates, site } from "../data/profile";
import { github, latestCommits } from "../lib/github";
import { externalLinkProps } from "../lib/links";
import { CountUp } from "./CountUp";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

const snapshot = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(github.generatedAt));

function commitDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function BuildLog() {
  return (
    <section id="build-log" className="section build">
      <div className="container">
        <SectionHead
          title="The work behind the work."
          lede="A dated record of what was published, plus the last commits read straight from GitHub. No streak claims, no fake activity graph."
          meta="Build log · live"
        />

        <dl className="build__stats" data-reveal>
          <div>
            <dt>public repositories</dt>
            <dd>
              <CountUp value={github.totals.publicRepos} />
            </dd>
          </div>
          <div>
            <dt>original project repositories</dt>
            <dd>
              <CountUp value={github.totals.projectRepos} />
            </dd>
          </div>
          <div>
            <dt>certificates</dt>
            <dd>
              <CountUp value={certificates.length} />
            </dd>
          </div>
          <div>
            <dt>hackathon builds</dt>
            <dd>
              <CountUp value={2} />
            </dd>
          </div>
        </dl>

        <div className="build__grid">
          <div className="timeline">
            {buildLog.map((entry, index) => (
              <article
                className="timeline-item"
                key={entry.period}
                data-reveal
                style={
                  { "--reveal-delay": `${Math.min(index, 5) * 55}ms` } as CSSProperties
                }
              >
                <p className="timeline-item__period">{entry.period}</p>
                <div className="timeline-item__body">
                  <span className="timeline-item__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{entry.title}</h3>
                  <p>{entry.body}</p>
                  <div className="timeline-item__links">
                    {entry.links.map((link) => (
                      <a key={link.label} href={link.href} {...externalLinkProps(link.href)}>
                        {link.label} <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="live-feed" aria-labelledby="live-feed-title" data-reveal>
            <div className="live-feed__head">
              <p className="live-feed__tag">
                <span className="dot" aria-hidden="true" /> Latest from GitHub
              </p>
              <h3 id="live-feed-title">Recent commits</h3>
              <p className="live-feed__meta">Snapshot {snapshot} · refreshed daily by Action</p>
            </div>

            <ol className="live-feed__list">
              {latestCommits.map((commit) => (
                <li key={`${commit.repo}-${commit.sha}`}>
                  <a href={commit.url} {...externalLinkProps(commit.url)}>
                    <span className="live-feed__top">
                      <span className="live-feed__repo">{commit.repo}</span>
                      <time dateTime={commit.date}>{commitDate(commit.date)}</time>
                    </span>
                    <span className="live-feed__message">{commit.message}</span>
                    <span className="live-feed__sha">{commit.sha}</span>
                  </a>
                </li>
              ))}
            </ol>

            <p className="live-feed__note">
              Read-only public API. Branch-creation noise is filtered out. This snapshot is
              committed by the scheduled workflow, not fetched in your browser.
            </p>

            <a className="section-foot-link" href={`${site.github}?tab=repositories`} {...externalLinkProps(`${site.github}?tab=repositories`)}>
              Browse the repositories <ArrowUpRight />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
