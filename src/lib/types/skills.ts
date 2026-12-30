import type { Component } from 'svelte';

export type SkillProficiency = 'preferred' | 'capable';

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly mobileName?: string;
  readonly icon: Component<{ class?: string }>;
  readonly proficiency: SkillProficiency;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly SkillItem[];
}
