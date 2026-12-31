import { ALL_PROJECTS } from '#lib/data/projects';
import type { ProjectItem } from '#lib/types/projects';

export default class ProjectService {
  constructor(
    private readonly projects: readonly ProjectItem[] = ALL_PROJECTS,
  ) {}

  list(): readonly ProjectItem[] {
    return this.projects;
  }

  find(identifier: string): ProjectItem | undefined {
    const normalized = decodeURIComponent(identifier).trim().toLowerCase();
    if (!normalized) {
      return undefined;
    }

    const slugified = normalized
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    return this.projects.find(
      (project) =>
        project.slug === normalized ||
        project.slug === slugified ||
        project.title.toLowerCase() === normalized ||
        project.id === normalized,
    );
  }
}
