import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'carelink',
    title: 'CareLink: Rule-Based Matching & Verification Platform',
    role: 'Full-Stack & Mobile Developer (Capstone)',
    period: '2025 – 2026',
    status: 'Completed',
    summary:
      'Cross-platform domestic helper recruitment platform developed in coordination with PESO Ormoc to digitalize manual logbook workflows.',
    highlights: [
      'Architected a React web app (Vercel), Android mobile app (.apk via Expo EAS), PHP REST API (Hostinger), and Cloudinary media storage.',
      'Designed a 61-table MySQL relational database supporting RBAC, digital NSRP registration, rule-based matching, and automated RA 10361 contracts.',
      'Conducted system evaluations with PESO Ormoc staff and refined admin portals and verification workflows based on feedback.',
    ],
    techStack: ['TypeScript', 'React', 'React Native', 'Expo', 'PHP', 'MySQL'],
    repoUrl: 'https://github.com/lomi-10/carelink',
    liveUrl: 'https://carelink-ph.com',
  },
  {
    id: 'homifind',
    title: 'HomiFind: Boarding House & Apartment Finder',
    role: 'Full-Stack Developer',
    period: '2026 – Present',
    status: 'In Development',
    summary:
      'Rental discovery platform helping students and workers in Ormoc City locate nearby boarding houses and apartments.',
    highlights: [
      'Built multi-parameter search and filtering by location, rental price, and property amenities.',
      'Backed by a custom PHP and MySQL REST architecture.',
    ],
    techStack: ['TypeScript', 'React Native', 'PHP', 'MySQL'],
    repoUrl: 'https://github.com/lomi-10/homifind',
  },
];
