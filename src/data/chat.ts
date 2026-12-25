import { figures } from './figures';
import { profile } from './profile';
import type { ChatReply, ChatTopic } from './types';

export const chatDemo = {
  title: 'I build live chat. Here is a small one.',
  description:
    'Write as the visitor and watch it arrive on the agent’s side. It runs in your browser, and the answers are preset.',
  inputHint: 'Typing fills in the first suggested question.',
};

export const greetingReply: ChatReply = {
  answer: 'Hi! Pick a question, or just start typing.',
};

export const chatTopics: ChatTopic[] = [
  {
    question: 'What are you working on?',
    answer:
      'I build the frontend for Live Chat and CRM in Emildon, a SaaS product suite. I also build client websites with Astro.',
    link: { label: 'Read the Emildon case study', href: '/work/emildon' },
  },
  {
    question: 'What’s your stack?',
    answer:
      'Mostly React, TypeScript, and Tailwind CSS. I use Astro for websites and Flutter for mobile apps.',
    link: { label: 'See all skills', href: '/#skills' },
  },
  {
    question: 'Are you available?',
    answer:
      'Yes, I’m open to frontend roles with React and TypeScript. I’m based in Jakarta, and remote, hybrid, or on-site all work for me.',
    link: { label: 'Send me an email', href: `mailto:${profile.email}` },
  },
  {
    question: 'Have you built real-time features?',
    answer:
      'Yes. In Emildon Live Chat I build the agent dashboard and the website widget, with real-time messaging, agent presence, and event-driven notifications.',
    link: { label: 'Read the Emildon case study', href: '/work/emildon' },
  },
  {
    question: 'How many websites have you built?',
    answer: `${figures.clientSites}+ production sites in ${figures.siteIndustries}+ industries, in Indonesia and abroad, on a shared Astro starter template I helped develop.`,
    link: { label: 'See the client websites', href: '/work/client-websites' },
  },
  {
    question: 'Do you build mobile apps?',
    answer:
      'Yes, with Flutter. I owned the staff loan module in CIMB Niaga’s HRMS app, and built employee self-service forms for Hasnur Group.',
    link: { label: 'Read the Arjuna case study', href: '/work/arjuna' },
  },
  {
    question: 'Any fintech or banking experience?',
    answer:
      'Yes. I built merchant onboarding for EDC and QRIS payments at Yokke, and staff loan applications for CIMB Niaga.',
    link: { label: 'See my work', href: '/#work' },
  },
  {
    question: 'Have you led a team?',
    answer: `Yes. As Product Lead at Assist.id I led a team of ${figures.teamSize} delivering Kamar Medis Enterprise for two dental clinic chains, while still writing frontend code.`,
    link: { label: 'See my experience', href: '/#experience' },
  },
  {
    question: 'How did you get started?',
    answer:
      'In QA automation with Selenium and Python at Assist.id in 2019, then I moved to frontend development there.',
    link: { label: 'See my experience', href: '/#experience' },
  },
];
