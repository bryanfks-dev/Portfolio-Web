interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly summary: string;
}

interface AboutFactItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
  readonly tabular?: boolean;
}

interface AboutStackItem {
  readonly id: string;
  readonly title: string;
  readonly items: string;
}

interface DetailedExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly companyUrl?: string;
  readonly summary: string;
}
