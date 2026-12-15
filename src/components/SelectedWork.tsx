import { projects } from "../data/profile";
import { ProjectCard } from "./ProjectCard";
import { SectionHead } from "./SectionHead";

export function SelectedWork() {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <SectionHead
          title="Selected work"
          lede="Six projects that show the range: product engineering, native apps, interface design, and release quality."
          meta="2026 · 06 projects"
        />

        <div className="work-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} priority={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
