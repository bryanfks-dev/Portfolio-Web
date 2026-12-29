type SkillProficiency = 'preferred' | 'capable';

interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly mobileName?: string;
  readonly iconSlug: string;
  readonly proficiency: SkillProficiency;
}

interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly SkillItem[];
}
