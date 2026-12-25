import arjuna from '@/assets/work/arjuna.webp';
import emildonCrm from '@/assets/work/emildon-crm.webp';
import emildonLiveChat from '@/assets/work/emildon-livechat.webp';
import garudaRenewables from '@/assets/work/garuda-renewables.webp';
import type { Link, Screenshot } from './types';

export const screenshots = {
  arjuna: {
    src: arjuna,
    alt: 'Three Arjuna screens: My Benefit, Staff Loan, and the loan submission list',
  },
  emildonCrm: {
    src: emildonCrm,
    alt: 'Emildon CRM contact page showing labelled emails',
  },
  emildonLiveChat: {
    src: emildonLiveChat,
    alt: 'Emildon Live Chat conversation list and open conversation, with the website widget in front',
  },
  garudaRenewables: {
    src: garudaRenewables,
    alt: 'Garuda Renewables homepage with a rooftop solar photo and a free quote button',
  },
} satisfies Record<string, Screenshot>;

export const garudaLink: Link = {
  label: 'garudarenewables.com',
  href: 'https://garudarenewables.com/',
};

export const stacks = {
  arjuna: ['Flutter', 'Dart', 'GetX', 'Provider', 'Dio', 'Hive', 'Firebase Cloud Messaging'],
  clientSites: ['Astro', 'TypeScript', 'Tailwind CSS', 'SEO'],
  emildon: [
    'React 19',
    'TypeScript',
    'Vite',
    'Turborepo',
    'Zustand',
    'TanStack Query',
    'React Hook Form',
    'HeroUI',
    'Tailwind CSS',
    'Storybook',
    'Vitest',
  ],
};
