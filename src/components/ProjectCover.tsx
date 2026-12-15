import type { Project } from "../data/profile";

type ProjectCoverProps = {
  project: Project;
  priority?: boolean;
};

function TrashpandaCover() {
  return (
    <div className="project-cover project-cover--type project-cover--trashpanda" aria-hidden="true">
      <div className="cover-type__top">
        <span>Windows · Kotlin</span>
        <span>30 rules</span>
      </div>
      <div className="cover-type__main">
        <span>Clean the</span>
        <em>invisible.</em>
      </div>
      <div className="cover-type__bottom">
        <span>Local only</span>
        <span>Recycle Bin + undo</span>
      </div>
      <div className="cover-type__grid">
        {Array.from({ length: 30 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}

function ChronoCover() {
  return (
    <div className="project-cover project-cover--type project-cover--chrono" aria-hidden="true">
      <div className="cover-type__top">
        <span>Android · Compose</span>
        <span>Offline</span>
      </div>
      <div className="cover-type__main">
        <span>Time,</span>
        <em>kept.</em>
      </div>
      <div className="cover-type__bottom">
        <span>Pomodoro</span>
        <span>Room · Analytics</span>
      </div>
      <svg className="cover-type__clock" viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="58" />
        <circle cx="80" cy="80" r="2" fill="currentColor" stroke="none" />
        <path d="M80 38v42l27 16" />
        {Array.from({ length: 12 }).map((_, index) => {
          const angle = ((index * 30 - 90) * Math.PI) / 180;
          return (
            <line
              key={index}
              x1={80 + Math.cos(angle) * 48}
              y1={80 + Math.sin(angle) * 48}
              x2={80 + Math.cos(angle) * 54}
              y2={80 + Math.sin(angle) * 54}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function ProjectCover({ project, priority = false }: ProjectCoverProps) {
  if (project.cover) {
    return (
      <div className="project-cover project-cover--image">
        <img
          src={project.cover}
          alt={project.coverAlt ?? `${project.name} preview`}
          width={1200}
          height={750}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
    );
  }

  if (project.coverTheme === "trashpanda") return <TrashpandaCover />;
  if (project.coverTheme === "chrono") return <ChronoCover />;

  return (
    <div className="project-cover project-cover--type" aria-hidden="true">
      <div className="cover-type__top">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="cover-type__main">
        <span>{project.name}</span>
      </div>
    </div>
  );
}
