import type { Project } from '../../types/portfolio';

export const homifind: Project = {
  id: 'homifind',
  slug: 'homifind',
  repoName: 'lomi-10/homifind',
  title: 'HomiFind',
  role: 'Full-Stack Developer',
  period: '2026 – Present',
  status: 'In Development',
  shortDescription:
    'Boarding house and apartment finder helping students and workers in Ormoc City locate nearby rentals.',
  introduction:
    'HomiFind is a local rental discovery platform built to help students and workers in Ormoc City search and filter boarding houses and apartments without relying on scattered social media posts.',
  highlights: [
    'Implemented multi-parameter search and filtering by location, rental price, and property amenities.',
    'Backed by a custom PHP and MySQL REST architecture.',
  ],
  architecture: [
    { label: 'Frontend', detail: 'React Native (TypeScript)' },
    { label: 'Backend & Database', detail: 'PHP & MySQL (Laragon local environment)' },
  ],
  techStack: ['TypeScript', 'React Native', 'PHP', 'MySQL'],
  repoUrl: 'https://github.com/lomi-10/homifind',
  previews: [],
};
