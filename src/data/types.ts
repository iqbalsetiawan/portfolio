import type { ImageMetadata } from 'astro';

export interface Link {
  label: string;
  href: string;
}

export type StatIconName = 'calendar' | 'atom' | 'browser' | 'briefcase';

export interface Stat {
  count: number;
  suffix?: string;
  label: string;
  icon: StatIconName;
}

export interface Screenshot {
  src: ImageMetadata;
  alt: string;
}

export interface Project {
  title: string;
  client: string;
  role: string;
  period: string;
  summary: string;
}

export type FeaturedSlug = 'emildon' | 'client-websites' | 'arjuna';

export interface FeaturedProject extends Project {
  slug: FeaturedSlug;
  stack: string[];
  screenshots: Screenshot[];
  link?: Link;
}

export interface ColorToken {
  name: string;
  hex: string;
  contrast?: string;
}

export interface CardSample {
  canvas: string;
  border: string;
  contrast: string;
}

export interface TokensVisual {
  kind: 'tokens';
  before: CardSample;
  after: CardSample;
  groups: { name: string; tokens: ColorToken[] }[];
  note: string;
}

export interface MonorepoVisual {
  kind: 'monorepo';
  apps: string[];
  groups: { name: string; packages: string[] }[];
}

export type SectionVisual = TokensVisual | MonorepoVisual;

export interface CaseStudySection {
  id: string;
  title: string;
  body: string;
  points?: string[];
  detail?: string;
  screenshot?: Screenshot;
  visual?: SectionVisual;
}

export interface ClientSite {
  name: string;
  business: string;
  points: string[];
  link: Link;
  screenshot: Screenshot;
}

export interface CaseStudy {
  cover?: Screenshot;
  sites?: ClientSite[];
  stack: string[];
  sections: CaseStudySection[];
}

export interface OtherProject extends Project {
  screenshot: Screenshot;
}

export interface ChatReply {
  answer: string;
  link?: Link;
}

export interface ChatTopic extends ChatReply {
  question: string;
}

export interface Position {
  period: string;
  role: string;
  company: string;
  note?: string;
  highlights: string[];
  stack?: string[];
}

export interface Language {
  name: string;
  level: string;
}

export type SkillName =
  | 'Ant Design'
  | 'Astro'
  | 'CSS'
  | 'Dart'
  | 'Flutter'
  | 'GetX'
  | 'Git'
  | 'HTML'
  | 'JavaScript'
  | 'MUI'
  | 'Python'
  | 'React'
  | 'React Hook Form'
  | 'Redux'
  | 'Selenium'
  | 'Storybook'
  | 'Tailwind CSS'
  | 'TanStack Query'
  | 'TypeScript'
  | 'Vite'
  | 'Vitest'
  | 'Zustand';

export interface SkillGroup {
  name: string;
  skills: SkillName[];
}
