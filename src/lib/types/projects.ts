import type { Picture } from 'vite-imagetools';

export type ProjectCategoryId = 'all' | 'app' | 'tool';

export interface ProjectCategoryFilter {
  readonly id: ProjectCategoryId;
  readonly label: string;
}

export interface ProjectImpactItem {
  readonly highlight: string;
  readonly detail: string;
}

export interface ProjectRepoItem {
  readonly label: string;
  readonly url: string;
}

export interface ProjectDecisionItem {
  readonly title: string;
  readonly detail: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly stack: readonly string[];
  readonly year: string;
  readonly category: string;
  readonly filterCategory: Exclude<ProjectCategoryId, 'all'>;
  readonly summary: string;
  readonly image: Picture;
  readonly imageAlt: string;
  readonly href: string;
  readonly role: string;
  readonly license: string;
  readonly repos: readonly ProjectRepoItem[];
  readonly overview: string;
  readonly architecture: string;
  readonly keyDecisions?: readonly ProjectDecisionItem[];
  readonly impacts: readonly ProjectImpactItem[];
  readonly notes?: readonly string[];
  readonly metrics: string;
}
