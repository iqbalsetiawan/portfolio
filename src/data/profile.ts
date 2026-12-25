import { figures } from './figures';
import type { Language, Link, Stat } from './types';

export const profile = {
  name: 'Iqbal Setiawan',
  title: 'Frontend Engineer',
  location: 'Jakarta, Indonesia',
  headline: 'I build production web and mobile apps with React, TypeScript, and Flutter.',
  intro: `Over ${figures.softwareYears} years I have worked on SaaS products, fintech merchant onboarding, a banking HRMS app, and healthcare management systems. I started in QA automation and later led a product team, so I care about edge cases, clear requirements, and shipping on time.`,
  summary: `Frontend Engineer with ${figures.softwareYears}+ years in software and ${figures.reactYears}+ years building production web apps with React. I currently build the Live Chat and CRM apps of Emildon, a SaaS product suite, in React 19 and TypeScript, and have shipped ${figures.clientSites}+ client websites with Astro. Before that I worked on fintech merchant onboarding, a Flutter HRMS app for a bank, and healthcare systems. I started in QA automation and later served as Product Lead.`,
  email: 'ibal.setiawan08@gmail.com',
  resumeUrl: 'https://bit.ly/IqbalSetiawanResume',
};

export const socialLinks: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iqbal-setiawan/' },
  { label: 'GitHub', href: 'https://github.com/iqbalsetiawan' },
];

export const languages: Language[] = [
  { name: 'Indonesian', level: 'native' },
  { name: 'English', level: 'intermediate' },
];

export const navLinks: Link[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const stats: Stat[] = [
  { count: figures.softwareYears, suffix: '+', label: 'years in software', icon: 'calendar' },
  { count: figures.reactYears, suffix: '+', label: 'years with React', icon: 'atom' },
  { count: figures.clientSites, suffix: '+', label: 'client websites', icon: 'browser' },
  { count: figures.siteIndustries, suffix: '+', label: 'client industries', icon: 'briefcase' },
];
