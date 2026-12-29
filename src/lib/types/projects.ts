import type { Picture } from 'vite-imagetools';

export type ProjectCategoryId = 'all' | 'apis' | 'tools' | 'infra';

export interface ProjectCategoryFilter {
  readonly id: ProjectCategoryId;
  readonly label: string;
}

export interface ProjectToolItem {
  readonly label: string;
  readonly iconSlug: string;
}

export interface ProjectImpactItem {
  readonly highlight: string;
  readonly detail: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly stack: string;
  readonly year: string;
  readonly category: string;
  readonly filterCategory: Exclude<ProjectCategoryId, 'all'>;
  readonly summary: string;
  readonly notesBody: string;
  readonly notesMetrics: string;
  readonly image: Picture;
  readonly imageAlt: string;
  readonly href: string;
  readonly role: string;
  readonly license: string;
  readonly repoUrl: string;
  readonly overview: string;
  readonly architecture: string;
  readonly impacts: readonly ProjectImpactItem[];
  readonly metrics: string;
  readonly tools: readonly ProjectToolItem[];
  readonly prevSlug: string;
  readonly prevTitle: string;
  readonly nextSlug: string;
  readonly nextTitle: string;
}
