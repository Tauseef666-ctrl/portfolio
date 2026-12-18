import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { ArchiveProject } from "../data/profile";
import { autoProjects } from "../lib/github";
import { externalLinkProps } from "../lib/links";
import { archive } from "../lib/projects";
import { ArrowUpRight, Download, Github } from "./Icons";
import { SectionHead } from "./SectionHead";
import { Status } from "./Status";

type Focus = ArchiveProject["focus"];
type Filter = "All" | Focus;

const filters: Filter[] = ["All", "Web", "Android", "Desktop", "Learning"];

const allProjects: ArchiveProject[] = [...archive, ...autoProjects];

export function ArchiveWork() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? allProjects : allProjects.filter((project) => project.focus === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", allProjects.length]]);
    filters.slice(1).forEach((item) => {
      map.set(
        item,
        allProjects.filter((project) => project.focus === item).length,
      );
    });
    return map;
  }, []);

  return (
    <section id="archive" className="section archive">
      <div className="container">
        <SectionHead
          title="The rest of the shelf."
          lede={`${archive.length} curated builds — native apps, experiments, study platforms, and tools — plus any new original repository not listed here yet. Filter by what you want to inspect. Forks and private work are not counted.`}
          meta={`Archive · ${allProjects.length} projects`}
        />

        <div className="archive-controls">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                disabled={counts.get(item) === 0}
              >
                {item}
                <span>{String(counts.get(item) ?? 0).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <p className="archive-count" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div className="archive-list archive-list--enter" key={filter}>
          {visible.map((project, index) => {
            const primary = project.links.live ?? project.links.code;
            return (
              <details
                className="archive-item"
                id={`archive-${project.id}`}
                key={project.id}
                style={{ "--i": index } as CSSProperties}
              >
                <summary>
                  <span className="archive-item__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="archive-item__name">
                    {project.name}
                    {project.auto ? <em>Auto-listed</em> : null}
                  </span>
                  <span className="archive-item__category">{project.category}</span>
                  <Status status={project.status} />
                  <span className="archive-item__toggle" aria-hidden="true" />
                </summary>

                <div className="archive-item__body">
                  <div>
                    <p className="archive-item__note">{project.note}</p>
                    {project.details ? <p>{project.details}</p> : null}
                    {project.role ? (
                      <p className="archive-item__role">
                        <span className="mono">Role</span> {project.role}
                      </p>
                    ) : null}
                    {project.proof?.length ? (
                      <ul className="archive-item__proof">
                        {project.proof.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    <p className="archive-item__stack">{project.stack}</p>
                  </div>

                  <div className="archive-item__links">
                    {project.links.live ? (
                      <a href={project.links.live} {...externalLinkProps(project.links.live)}>
                        Live <ArrowUpRight />
                      </a>
                    ) : null}
                    {project.links.code ? (
                      <a href={project.links.code} {...externalLinkProps(project.links.code)}>
                        Source <Github />
                      </a>
                    ) : null}
                    {project.links.release ? (
                      <a href={project.links.release} {...externalLinkProps(project.links.release)}>
                        Release <Download />
                      </a>
                    ) : null}
                    {!primary ? <span className="mono">Not public yet</span> : null}
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        <a className="section-foot-link" href="https://github.com/Tauseef666-ctrl?tab=repositories" {...externalLinkProps("https://github.com/Tauseef666-ctrl?tab=repositories")}>
          All public repositories on GitHub <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
