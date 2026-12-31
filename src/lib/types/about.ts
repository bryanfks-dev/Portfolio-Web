import type { Picture } from 'vite-imagetools';

export interface AboutBio {
  readonly lead: string;
  readonly philosophy: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly logo: Picture;
  readonly location: string;
  readonly companyUrl?: string;
  readonly summary: string;
}

export interface AboutFactItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
  readonly tabular?: boolean;
}

export interface AboutHighlightItem {
  readonly id: string;
  readonly title: string;
  readonly items: readonly string[];
}
