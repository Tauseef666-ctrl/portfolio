import type { ProjectStatus } from "../data/profile";

const tone: Record<ProjectStatus, string> = {
  Live: "live",
  "Open source": "source",
  "In development": "progress",
  "Paused": "paused",
  "Repository only": "muted",
};

export function Status({ status }: { status: ProjectStatus }) {
  return (
    <span className="status" data-tone={tone[status]}>
      <span className="status__dot" aria-hidden="true" />
      {status}
    </span>
  );
}
