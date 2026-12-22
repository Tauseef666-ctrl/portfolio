import { certificates, education, languages, site } from "../data/profile";
import { github } from "../lib/github";
import { externalLinkProps } from "../lib/links";
import { CountUp } from "./CountUp";
import { ArrowDown, Asterisk, Github, Linkedin, Mail, MapPin } from "./Icons";
import { LocalClock } from "./LocalClock";
import { MagneticLink } from "./MagneticLink";

const snapshot = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(github.generatedAt));

export function Hero() {
  return (
    <section
      id="top"
      className="hero"
      aria-labelledby="hero-title"
      data-parallax
      data-spotlight
    >
      <div className="hero__dots" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__stage">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__word">Tauseef</span>
            </span>
            <span className="hero__line hero__line--indent">
              <span className="hero__word hero__word--accent">
                <span className="hero__ghost" aria-hidden="true">
                  Khan
                </span>
                <span className="hero__solid">Khan</span>
              </span>
            </span>
          </h1>

          <div className="hero__badge" aria-hidden="true">
            <svg className="hero__badge-ring" viewBox="0 0 220 220">
              <defs>
                <path
                  id="hero-badge-path"
                  d="M110,110 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                />
              </defs>
              <text>
                <textPath href="#hero-badge-path" startOffset="0">
                  OPEN TO FREELANCE WORK · BAHRAICH, INDIA · WEB · ANDROID ·
                  DESKTOP ·
                </textPath>
              </text>
            </svg>
            <span className="hero__badge-core">
              <Asterisk />
            </span>
          </div>
        </div>

        <div className="hero__lower">
          <div className="hero__copy">
            <p className="hero__statement">
              I build web, Android, and desktop products.{" "}
              <em>Then I test them until they hold up.</em>
            </p>
            <p className="hero__intro">{site.intro}</p>

            <div className="hero__actions">
              <MagneticLink className="btn btn--blue btn--lg" href="#work">
                See the work
                <ArrowDown />
              </MagneticLink>
              <a className="btn btn--ink btn--lg" href={`mailto:${site.email}`}>
                Hire me
                <Mail />
              </a>
            </div>

            <div className="hero__links">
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

          <aside className="hero__slip" aria-label="Quick facts">
            <div className="hero__slip-head">
              <span>Specimen sheet</span>
              <span>2026</span>
            </div>
            <dl className="hero__facts">
              <div>
                <dt>Based</dt>
                <dd>
                  <MapPin /> {site.location}
                </dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>
                  {education.board} · {education.credential} ·{" "}
                  {education.semester}
                </dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className="dot" aria-hidden="true" />
                  {site.availability}
                </dd>
              </div>
            </dl>
            <div className="hero__slip-foot" aria-hidden="true">
              <span>27.57° N</span>
              <span>81.59° E</span>
              <LocalClock />
            </div>
          </aside>
        </div>

        <dl className="hero__stats">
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
            <dt>primary languages</dt>
            <dd>
              <CountUp value={languages.length} />
            </dd>
          </div>
          <div>
            <dt>certificates on file</dt>
            <dd>
              <CountUp value={certificates.length} />
            </dd>
          </div>
        </dl>

        <p className="hero__source">
          Repository counts read live from GitHub · snapshot {snapshot} ·{" "}
          <a href={site.github} {...externalLinkProps(site.github)}>
            verify on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
