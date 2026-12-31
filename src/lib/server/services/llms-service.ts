import {
  ABOUT_BIO,
  ABOUT_FACTS,
  ABOUT_HIGHLIGHTS,
  DETAILED_EXPERIENCE,
} from '#lib/data/about';
import { SITE_PROFILE, SOCIAL_LINKS } from '#lib/data/site';
import type { ProjectItem } from '#lib/types/projects';

import type ProjectService from './project-service';

export default class LlmsService {
  constructor(private readonly projectService: ProjectService) {}

  private normalizeOrigin(origin: string): string {
    const trimmed = origin.trim();
    return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
  }

  private formatProjectMarkdown(origin: string, project: ProjectItem): string {
    const base = this.normalizeOrigin(origin);
    const lines: string[] = [
      `# ${project.title}`,
      '',
      `> ${project.summary}`,
      '',
      `- **Year**: ${project.year}`,
      `- **Category**: ${project.category}`,
      `- **Role**: ${project.role}`,
      `- **License**: ${project.license}`,
      `- **Stack**: ${project.stack.join(', ')}`,
      `- **URL**: ${base}${project.href}`,
      '',
      '## Overview',
      '',
      project.overview,
      '',
      '## Architecture',
      '',
      project.architecture,
    ];

    if (project.keyDecisions && project.keyDecisions.length > 0) {
      lines.push(
        '',
        '## Key Decisions',
        '',
        ...project.keyDecisions.map(
          (decision) => `- **${decision.title}**: ${decision.detail}`,
        ),
      );
    }

    lines.push(
      '',
      '## Impact',
      '',
      ...project.impacts.map(
        (impact) => `- **${impact.highlight}**: ${impact.detail}`,
      ),
    );

    if (project.notes && project.notes.length > 0) {
      lines.push(
        '',
        '## Important Notes',
        '',
        ...project.notes.map((note) => `- ${note}`),
      );
    }

    if (project.repos.length > 0) {
      lines.push(
        '',
        '## Repositories',
        '',
        ...project.repos.map((repo) => `- ${repo.label}: ${repo.url}`),
      );
    }

    return `${lines.join('\n')}\n`;
  }

  buildIndex(origin: string): string {
    const base = this.normalizeOrigin(origin);
    const projects = this.projectService.list();

    const lines: string[] = [
      `# ${SITE_PROFILE.name} (${SITE_PROFILE.brand})`,
      '',
      `> ${SITE_PROFILE.bio}`,
      '',
      '## Pages',
      '',
      `- [About & Contact](${base}/about.md): Bio, engineering philosophy, work experience, and contact details.`,
      `- [Projects](${base}/projects.md): Selected software engineering projects and case studies.`,
      '',
      '## Case Studies',
      '',
      ...projects.map(
        (project) =>
          `- [${project.title}](${base}/projects/${encodeURIComponent(project.slug)}.md): ${project.summary}`,
      ),
      '',
      '## Links',
      '',
      ...SOCIAL_LINKS.map((link) => `- ${link.label}: ${link.href}`),
      `- Sitemap: ${base}/sitemap.xml`,
    ];

    return `${lines.join('\n')}\n`;
  }

  buildAbout(origin: string): string {
    const base = this.normalizeOrigin(origin);
    const lines: string[] = [
      `# About ${SITE_PROFILE.name}`,
      '',
      SITE_PROFILE.bio,
      '',
      ABOUT_BIO.lead,
      '',
      ABOUT_BIO.philosophy,
      '',
      '## Facts',
      '',
      ...ABOUT_FACTS.map((fact) => `- **${fact.label}**: ${fact.value}`),
      '',
      '## Highlights',
      '',
      ...ABOUT_HIGHLIGHTS.map(
        (highlight) =>
          `- **${highlight.title}**: ${highlight.items.join(', ')}`,
      ),
      '',
      '## Experience',
      '',
      ...DETAILED_EXPERIENCE.map(
        (exp) =>
          `- **${exp.role} — ${exp.company}** (${exp.period}, ${exp.location}): ${exp.summary}`,
      ),
      '',
      '## Contact & Links',
      '',
      `- Website: ${base}/about`,
      ...SOCIAL_LINKS.map((link) => `- ${link.label}: ${link.href}`),
    ];

    return `${lines.join('\n')}\n`;
  }

  buildProjects(origin: string): string {
    const base = this.normalizeOrigin(origin);
    const projects = this.projectService.list();

    const lines: string[] = [
      '# Projects',
      '',
      `Selected software engineering projects by ${SITE_PROFILE.name} (${SITE_PROFILE.brand}).`,
      '',
      ...projects.flatMap((project) => [
        `## ${project.title} (${project.year})`,
        '',
        `- **Category**: ${project.category}`,
        `- **Role**: ${project.role}`,
        `- **Stack**: ${project.stack.join(', ')}`,
        `- **Summary**: ${project.summary}`,
        `- **Case Study**: [${project.title}](${base}/projects/${encodeURIComponent(project.slug)}.md)`,
        '',
      ]),
    ];

    return lines.join('\n');
  }

  buildProjectDetail(origin: string, identifier: string): string | undefined {
    const project = this.projectService.find(identifier);
    if (!project) {
      return undefined;
    }

    return this.formatProjectMarkdown(origin, project);
  }
}
