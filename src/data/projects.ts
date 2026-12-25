import essMobile from '@/assets/work/ess-mobile.webp';
import kamarMedis from '@/assets/work/kamar-medis.webp';
import yokke from '@/assets/work/yokke.webp';
import { figures } from './figures';
import { garudaLink, screenshots, stacks } from './shared';
import type { FeaturedProject, OtherProject } from './types';

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'emildon',
    title: 'Emildon Live Chat and CRM',
    client: 'College of Contract Management (UK)',
    role: 'Front End Developer, freelance',
    period: 'Aug 2025 to present',
    summary:
      'Emildon is a SaaS product suite for businesses. I build the frontend for its Live Chat and CRM apps, and also work on Task Manager and the public landing pages.',
    stack: ['React 19', 'TypeScript', 'Turborepo', 'Zustand', 'TanStack Query', 'Tailwind CSS'],
    screenshots: [screenshots.emildonLiveChat, screenshots.emildonCrm],
    link: { label: 'emildon.com', href: 'https://www.emildon.com/' },
  },
  {
    slug: 'client-websites',
    title: `${figures.clientSites}+ websites for small and medium businesses`,
    client: 'College of Contract Management (UK)',
    role: 'Front End Developer, freelance',
    period: '2026 to present',
    summary: `Production sites in ${figures.siteIndustries}+ industries, in Indonesia and abroad, from build to domain deployment.`,
    stack: stacks.clientSites,
    screenshots: [screenshots.garudaRenewables],
    link: garudaLink,
  },
  {
    slug: 'arjuna',
    title: 'Arjuna staff loan module',
    client: 'CIMB Niaga, through PT IDStar Cipta Teknologi',
    role: 'Front End Developer',
    period: 'Jul 2024 to May 2025',
    summary:
      'Arjuna is the HRMS mobile app for CIMB Niaga employees. I owned the module for personal, home, and vehicle loans.',
    stack: stacks.arjuna,
    screenshots: [screenshots.arjuna],
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: 'Yokke Merchant Aggregator',
    client: 'Yokke, through PT Pro Sigmaka Mandiri',
    role: 'Front End Developer',
    period: '2022 to 2023',
    summary:
      'A web platform banks and partners use to onboard merchants to EDC and QRIS payments, with multi-stage approvals and bulk submission. Built with React and Ant Design.',
    screenshot: { src: yokke, alt: 'Yokke Merchant Aggregator welcome page and sidebar menu' },
  },
  {
    title: 'Kamar Medis',
    client: 'Assist.id',
    role: 'Front End Developer, then Product Lead',
    period: '2019 to 2022',
    summary: `A React web app that runs day-to-day operations for multi-branch clinics. I built major modules and ${figures.reports}+ reports, then led a team of ${figures.teamSize} on the Enterprise version.`,
    screenshot: { src: kamarMedis, alt: 'Kamar Medis clinic dashboard with patient counts' },
  },
  {
    title: 'ESS Mobile',
    client: 'Hasnur Group',
    role: 'Flutter Developer, freelance',
    period: '2024',
    summary: `A Flutter employee self-service app with ${figures.essForms}+ forms, including business trip requests with automatic cost calculation.`,
    screenshot: { src: essMobile, alt: 'ESS Mobile attendance charts and location check-in' },
  },
];
