import { buildLog, buildStats, site } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight } from "./Icons";
import { SectionHead } from "./SectionHead";

export function BuildLog() {
  return (
    <section id="build-log" className="section build-section">
      <div className="container">
        <SectionHead
          title="The work behind the work"
          lede="A factual record of what was published and when, based on repository dates."
          meta="Jan–Dec 2026"
        />

        <dl className="build-stats">
          {buildStats.map((stat) => (
            <div className="build-stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="timeline">
          {buildLog.map((entry) => (
            <article className="timeline-item" key={entry.period}>
              <p className="timeline-item__period">{entry.period}</p>
              <div className="timeline-item__body">
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
                <div className="timeline-item__links">
                  {entry.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      {...externalLinkProps(link.href)}
                    >
                      {link.label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          className="section-foot-link"
          href={site.github}
          target="_blank"
          rel="noreferrer"
        >
          See the full repository list <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
