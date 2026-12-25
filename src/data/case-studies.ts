import arjuna from '@/assets/work/arjuna.webp';
import arraAdvertising from '@/assets/work/arra-advertising.webp';
import drivePlus from '@/assets/work/drive-plus.webp';
import emildonCrmContact from '@/assets/work/emildon-crm-contact.webp';
import emildonCrm from '@/assets/work/emildon-crm.webp';
import emildonLiveChat from '@/assets/work/emildon-livechat.webp';
import garudaRenewables from '@/assets/work/garuda-renewables.webp';
import morefine from '@/assets/work/morefine.webp';
import type { CaseStudy, FeaturedSlug } from './types';

export const caseStudies: Record<FeaturedSlug, CaseStudy> = {
  emildon: {
    cover: {
      src: emildonCrm,
      alt: 'Emildon CRM contact page showing labelled emails',
    },
    stack: [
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
    sections: [
      {
        id: 'live-chat',
        title: 'Live Chat',
        body: 'Live Chat has two sides: a dashboard where agents answer conversations, and a widget that businesses embed on their own websites. I work on both.',
        points: [
          'Real-time messaging between website visitors and agents.',
          'Agent presence.',
          'Event-driven notifications.',
        ],
        screenshot: {
          src: emildonLiveChat,
          alt: 'Live Chat conversation list and open conversation, with the website widget in front',
        },
      },
      {
        id: 'realtime',
        title: 'Keeping chat live',
        body: 'Agents sometimes stopped receiving new chats until they refreshed the page. The connection still reported “connected”, but a failed channel subscription was never retried, so no events arrived.',
        detail: 'I added three layers:',
        points: [
          'Failed subscriptions now retry with exponential backoff.',
          'A heartbeat check forces a reconnect when the connection goes quiet.',
          'A background check compares the latest conversations with the server every 45 seconds, and again when the tab becomes visible or the network returns.',
        ],
      },
      {
        id: 'crm',
        title: 'CRM',
        body: 'The CRM keeps companies, contacts, and deals in one place.',
        points: [
          'Company and contact management.',
          'Sales pipelines.',
          'Activity timelines and inline notes.',
          'Reusable table actions, shared across list views.',
        ],
        screenshot: {
          src: emildonCrmContact,
          alt: 'CRM contact overview with custom fields, contact details, and the latest note',
        },
      },
      {
        id: 'design-tokens',
        title: 'Design tokens for the CRM',
        body: 'The CRM interface looked soft: white cards on white, borders that were hard to see, and too many shades of grey.',
        detail:
          'I defined a small set of surface, line, and ink tokens around one rule: clear separation, strong contrast, as little decoration as possible. Then I documented them and applied them module by module, including detail pages, the dashboard, pipelines, calendar, reports, settings, and import.',
        visual: {
          kind: 'tokens',
          before: { canvas: '#ffffff', border: '#e6e6e6', contrast: '1.25:1' },
          after: { canvas: '#f4f5f7', border: '#bec5cf', contrast: '1.74:1' },
          groups: [
            {
              name: 'Surface',
              tokens: [
                { name: 'surface-canvas', hex: '#f4f5f7' },
                { name: 'surface-hover', hex: '#e9ecf0' },
              ],
            },
            {
              name: 'Line',
              tokens: [
                { name: 'line-strong', hex: '#bec5cf', contrast: '1.74:1' },
                { name: 'line-subtle', hex: '#e4e7ec', contrast: '1.24:1' },
              ],
            },
            {
              name: 'Ink',
              tokens: [
                { name: 'ink-primary', hex: '#101828', contrast: '17.75:1' },
                { name: 'ink-secondary', hex: '#5b6475', contrast: '5.96:1' },
                { name: 'ink-muted', hex: '#8a94a6', contrast: '3.06:1' },
              ],
            },
          ],
          note: 'Contrast is measured against white. Text people need to read stays at 4.5:1 or higher, and ink-muted is only for placeholders, disabled states, and decorative icons.',
        },
      },
      {
        id: 'monorepo',
        title: 'One monorepo',
        body: 'The code lives in a Turborepo monorepo. Five apps share 17 packages, and each app imports 13 to 15 of them.',
        visual: {
          kind: 'monorepo',
          apps: ['Dashboard', 'Live Chat', 'Chat widget', 'CRM', 'Task Manager'],
          groups: [
            { name: 'Interface', packages: ['components', 'layouts', 'styles', 'storybook'] },
            { name: 'Data', packages: ['networks', 'network-resources', 'service', 'firebase'] },
            { name: 'State and logic', packages: ['stores', 'hooks', 'contexts', 'utils'] },
            { name: 'Language and types', packages: ['i18n', 'types'] },
            {
              name: 'Tooling',
              packages: ['eslint-config', 'typescript-config', 'vite-config'],
            },
          ],
        },
      },
      {
        id: 'public-pages',
        title: 'Faster public pages',
        body: 'I also built the public landing pages for Emildon.',
        detail: 'To make them load faster, I split the vendor bundles and moved images to WebP.',
      },
    ],
  },
  'client-websites': {
    sites: [
      {
        name: 'Garuda Renewables',
        business: 'Solar and EV charging, Bengaluru',
        points: [
          'Five pages, including solar and EV charging.',
          'Solar savings calculator with a subsidy estimate.',
          'Site survey form that opens WhatsApp with the details filled in.',
        ],
        link: { label: 'garudarenewables.com', href: 'https://garudarenewables.com/' },
        screenshot: {
          src: garudaRenewables,
          alt: 'Garuda Renewables homepage with a rooftop solar photo and a free quote button',
        },
      },
      {
        name: 'Drive Plus',
        business: 'Car and motorcycle rental, Gujarat',
        points: [
          'Five pages, with 15 cars and motorcycles.',
          'Vehicle details popup with a rental request on WhatsApp.',
          'WhatsApp messages in English and Gujarati.',
        ],
        link: { label: 'driveplusindia.com', href: 'https://driveplusindia.com/' },
        screenshot: {
          src: drivePlus,
          alt: 'Drive Plus homepage with a white car and buttons to browse vehicles',
        },
      },
      {
        name: 'Morefine Perfume',
        business: 'Perfume brand, Indonesia',
        points: [
          'Five pages in Indonesian.',
          'Product view that switches between two scents.',
          'Contact form that sends to WhatsApp.',
        ],
        link: { label: 'morefineofficial.com', href: 'https://morefineofficial.com/' },
        screenshot: {
          src: morefine,
          alt: 'Morefine homepage with a perfume bottle in front of a black and white portrait',
        },
      },
      {
        name: 'Arra Advertising',
        business: 'Signage and neon boxes, Jakarta',
        points: [
          'Five pages in Indonesian.',
          'Project gallery with category filters.',
          'Four-step process, from consultation to installation.',
        ],
        link: {
          label: 'pembuatanhuruftimbul-neonbox.com',
          href: 'https://pembuatanhuruftimbul-neonbox.com/',
        },
        screenshot: {
          src: arraAdvertising,
          alt: 'Arra Advertising homepage with a large black and red headline and company figures',
        },
      },
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'SEO'],
    sections: [
      {
        id: 'template',
        title: 'One starter template',
        body: 'Every new site is built from a shared starter template that I helped develop. It keeps quality and SEO setup consistent across sites.',
      },
      {
        id: 'delivery',
        title: 'From build to domain',
        body: 'I take each site from build to domain deployment. So far that is 40+ production sites in 25+ industries, in Indonesia and abroad.',
      },
    ],
  },
  arjuna: {
    cover: {
      src: arjuna,
      alt: 'Three Arjuna screens: My Benefit, Staff Loan, and the loan submission list',
    },
    stack: ['Flutter', 'Dart', 'GetX', 'Provider', 'Dio', 'Hive', 'Firebase Cloud Messaging'],
    sections: [
      {
        id: 'loan-applications',
        title: 'Loan applications',
        body: 'Employees use the module to apply for personal, home (KPR), and vehicle (KPM) loans. Each application is a multi-step flow with:',
        points: [
          'Progress indicators.',
          'Currency-formatted inputs.',
          'Document capture and upload.',
          'PDF preview.',
          'A status timeline.',
        ],
      },
      {
        id: 'penetration-testing',
        title: 'Penetration testing',
        body: 'I prepared the Android and iOS builds for penetration testing, with the security settings each test phase required. The security features themselves were already part of the app.',
      },
      {
        id: 'scope',
        title: 'Scope',
        body: 'I worked on the mobile app only, not the web admin.',
      },
    ],
  },
};
