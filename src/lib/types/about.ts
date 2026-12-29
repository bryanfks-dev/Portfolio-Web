import type { Component } from 'svelte';

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly logo: Component<{ class?: string }>;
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

export interface AboutStackItem {
  readonly id: string;
  readonly title: string;
  readonly items: string;
}
