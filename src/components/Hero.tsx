import { certificates, languages, site } from "../data/profile";
import { github } from "../lib/github";
import { externalLinkProps } from "../lib/links";
import { CountUp } from "./CountUp";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "./Icons";
import { MagneticLink } from "./MagneticLink";

const snapshot = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(github.generatedAt));

export function Hero() {
  return (
    <section id="top" className="hero-v2" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-v2__masthead">
          <p className="hero-v2__kicker">Tauseef Khan — developer & designer</p>
          <p className="hero-v2__place">
            <MapPin /> Bahraich, Uttar Pradesh
          </p>
          <p className="hero-v2__edition">Field notes / 2026</p>
        </div>

        <div className="hero-v2__grid">
          <div className="hero-v2__copy">
            <p className="hero-v2__availability">
              <span className="dot" aria-hidden="true" />
              {site.availability}
            </p>

            <h1 id="hero-title" className="hero-v2__title">
              <span>I build web, Android,</span>
              <span>and desktop products.</span>
              <span>Then I test them</span>
              <span className="hero-v2__accent">until they hold up.</span>
            </h1>

            <p className="hero-v2__intro">{site.intro}</p>

            <div className="hero-v2__actions">
              <MagneticLink className="button button--lg" href="#work">
                View work
                <ArrowDown />
              </MagneticLink>
              <a className="button button--ghost" href={`mailto:${site.email}`}>
                Hire me
                <Mail />
              </a>
            </div>

            <div className="hero-v2__links">
              <a href={site.github} {...externalLinkProps(site.github)}>
                <Github /> GitHub
              </a>
              <a href={site.linkedin} {...externalLinkProps(site.linkedin)}>
                <Linkedin /> LinkedIn
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail /> {site.email}
              </a>
            </div>
          </div>

          <div className="hero-v2__ambient" aria-hidden="true">
            <div className="orbit orbit--outer" />
            <div className="orbit orbit--inner" />
            <div className="orbit orbit--ticks" />
            <span className="orbit__dot" />
            <span className="orbit__label orbit__label--top">27.57° N / 81.59° E</span>
            <span className="orbit__label orbit__label--mid">BAHRAICH</span>
            <span className="orbit__label orbit__label--bottom">OPEN / FREELANCE</span>
            <span className="orbit__center">TK</span>
          </div>
        </div>

        <dl className="hero-v2__stats">
          <div>
            <dd>
              <CountUp value={github.totals.publicRepos} />
            </dd>
            <dt>public repositories</dt>
          </div>
          <div>
            <dd>
              <CountUp value={github.totals.projectRepos} />
            </dd>
            <dt>original project repositories</dt>
          </div>
          <div>
            <dd>
              <CountUp value={languages.length} />
            </dd>
            <dt>primary languages</dt>
          </div>
          <div>
            <dd>
              <CountUp value={certificates.length} />
            </dd>
            <dt>certificates on file</dt>
          </div>
        </dl>

        <p className="hero-v2__source">
          Repository counts read live from GitHub · snapshot {snapshot} ·{" "}
          <a href={site.github} {...externalLinkProps(site.github)}>
            verify on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
