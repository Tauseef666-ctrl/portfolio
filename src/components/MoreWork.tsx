import { site, supportingProjects } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Github } from "./Icons";
import { SectionHead } from "./SectionHead";
import { Status } from "./Status";

export function MoreWork() {
  return (
    <section className="section more-section">
      <div className="container">
        <SectionHead
          title="More work"
          lede="Supporting projects, experiments, and tools — compact, grouped, and linked."
          meta="12 more projects"
        />

        <div className="work-table">
          <div className="work-table__head" aria-hidden="true">
            <span>Project</span>
            <span>Focus</span>
            <span>Status</span>
            <span>Links</span>
          </div>

          {supportingProjects.map((project) => (
            <article className="work-row" key={project.id}>
              <div className="work-row__project">
                <h3>{project.name}</h3>
                <p>{project.note}</p>
              </div>

              <div className="work-row__focus">
                <span>{project.category}</span>
                <small>{project.stack}</small>
              </div>

              <div className="work-row__status">
                <Status status={project.status} />
              </div>

              <div className="work-row__links">
                {project.links.live ? (
                  <a
                    className="mini-link"
                    href={project.links.live}
                    {...externalLinkProps(project.links.live)}
                  >
                    Live <ArrowUpRight />
                  </a>
                ) : null}
                {project.links.code ? (
                  <a
                    className="mini-link"
                    href={project.links.code}
                    {...externalLinkProps(project.links.code)}
                  >
                    Code <Github />
                  </a>
                ) : null}
                {!project.links.live && !project.links.code ? (
                  <span className="work-row__empty">—</span>
                ) : null}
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
          Browse all repositories on GitHub <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
