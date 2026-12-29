export type SkillProficiency = 'preferred' | 'capable';

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly mobileName?: string;
  readonly iconSlug: string;
  readonly proficiency: SkillProficiency;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly SkillItem[];
}
