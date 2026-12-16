import raw from "../../data/projects.json";
import type { ArchiveProject, FeaturedProject } from "../data/profile";

/**
 * Curated project data lives in /data/projects.json so it can be reviewed,
 * diffed, and published without touching component code.
 */
export const featured = raw.featured as FeaturedProject[];
export const archive = raw.archive as ArchiveProject[];
