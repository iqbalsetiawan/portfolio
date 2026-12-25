import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  { name: 'Core', skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Astro'] },
  {
    name: 'State, data, forms',
    skills: ['Zustand', 'Redux', 'TanStack Query', 'React Hook Form'],
  },
  { name: 'UI', skills: ['Tailwind CSS', 'Ant Design', 'MUI', 'Storybook'] },
  { name: 'Mobile', skills: ['Flutter', 'Dart', 'GetX'] },
  { name: 'Tooling and testing', skills: ['Vite', 'Vitest', 'Git', 'Selenium', 'Python'] },
];
