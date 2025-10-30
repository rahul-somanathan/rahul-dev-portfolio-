import data from "@/data/projects.json";
import type { Project } from "@/data/types";

const projects = (data as Project[]).map(p => ({
  ...p,
  // Derive a sortable end date (open-ended = current)
  _endSortable: p.period.end ?? "9999-12"
}));

export type ProjectListItem = Project & { _endSortable: string };

export function getProjects(): ProjectListItem[] {
  // Sort by end date desc, then start desc
  return [...projects].sort((a, b) => {
    if (a._endSortable !== b._endSortable) return a._endSortable < b._endSortable ? 1 : -1;
    return a.period.start < b.period.start ? 1 : -1;
  });
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}
