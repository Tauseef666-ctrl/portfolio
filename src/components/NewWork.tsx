import { newProjects } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Github } from "./Icons";
import { ProjectCover } from "./ProjectCover";
import { SectionHead } from "./SectionHead";
import { Status } from "./Status";

export function NewWork() {
  return (
    <section className="section new-section">
      <div className="container">
        <SectionHead
          title="New & noteworthy"
          lede="Recent builds across learning, curriculum, and production web apps."
          meta="2026 · 04 projects"
        />

        <div className="new-grid">
          {newProjects.map((project) => {
            const primary = project.links.live ?? project.links.code;

            return (
              <article className="new-card" id={`new-${project.id}`} key={project.id}>
                <div className="new-card__cover">
                  <ProjectCover project={project} />
                </div>

                <div className="new-card__body">
                  <div className="new-card__meta">
                    <span>{project.category}</span>
                    <Status status={project.status} />
                  </div>

                  <h3>
                    {primary ? (
                      <a href={primary} {...externalLinkProps(primary)}>
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>

                  <p className="new-card__summary">{project.summary}</p>
                  <p className="new-card__proof">{project.proof.join(" · ")}</p>

                  <div className="new-card__links">
                    {project.links.live ? (
                      <a
                        className="text-link"
                        href={project.links.live}
                        {...externalLinkProps(project.links.live)}
                      >
                        Live site <ArrowUpRight />
                      </a>
                    ) : null}
                    {project.links.code ? (
                      <a
                        className="text-link"
                        href={project.links.code}
                        {...externalLinkProps(project.links.code)}
                      >
                        Source <Github />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
