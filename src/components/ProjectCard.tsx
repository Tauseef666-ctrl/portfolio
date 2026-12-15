import type { Project } from "../data/profile";
import { externalLinkProps } from "../lib/links";
import { ArrowUpRight, Github, Minus, Plus } from "./Icons";
import { ProjectCover } from "./ProjectCover";
import { Status } from "./Status";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const primary = project.links.live ?? project.links.code ?? project.links.release;

  return (
    <article
      id={`project-${project.id}`}
      className={`project project--${project.layout}`}
      aria-labelledby={`${project.id}-title`}
    >
      {primary ? (
        <a
          className="project__cover-link"
          href={primary}
          tabIndex={-1}
          aria-hidden="true"
          {...externalLinkProps(primary)}
        >
          <ProjectCover project={project} priority={priority} />
        </a>
      ) : (
        <div className="project__cover-link">
          <ProjectCover project={project} priority={priority} />
        </div>
      )}

      <div className="project__body">
        <div className="project__meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
          <Status status={project.status} />
        </div>

        <h3 className="project__title" id={`${project.id}-title`}>
          {primary ? (
            <a href={primary} {...externalLinkProps(primary)}>
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>

        <p className="project__summary">{project.summary}</p>

        <ul className="project__proof" aria-label="Project highlights">
          {project.proof.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project__stack" aria-label="Technology stack">
          {project.stack.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>

        <div className="project__links">
          {project.links.live ? (
            <a className="text-link" href={project.links.live} {...externalLinkProps(project.links.live)}>
              Live site <ArrowUpRight />
            </a>
          ) : null}
          {project.links.code ? (
            <a className="text-link" href={project.links.code} {...externalLinkProps(project.links.code)}>
              Source <Github />
            </a>
          ) : null}
          {project.links.release ? (
            <a
              className="text-link"
              href={project.links.release}
              {...externalLinkProps(project.links.release)}
            >
              Releases <ArrowUpRight />
            </a>
          ) : null}
        </div>

        <details className="project__details">
          <summary>
            <span>Project detail</span>
            <span className="project__details-icons" aria-hidden="true">
              <Plus className="icon-plus" />
              <Minus className="icon-minus" />
            </span>
          </summary>
          <div className="project__details-body">
            <p>{project.description}</p>
            <p className="project__role">
              <span>Role</span>
              {project.role}
            </p>
          </div>
        </details>
      </div>
    </article>
  );
}
