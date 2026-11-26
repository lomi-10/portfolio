import type { Profile, SkillGroup } from '../types/portfolio';

export const profile: Profile = {
  name: 'Jess David B. Almeñe',
  role: 'Computer Science Student & Full-Stack Developer',
  location: 'Merida, Leyte, Philippines',
  email: 'almenejessdavid@gmail.com',
  availability: 'Open to OJT / Software Development Internships',
  summary:
    'Computer Science student with hands-on experience building full-stack web and mobile applications using TypeScript, React, React Native, PHP, and MySQL. Experienced in designing relational databases, developing REST APIs, and translating manual workflows into practical digital systems.',
  links: {
    github: 'https://github.com/lomi-10',
    linkedin: 'https://linkedin.com/in/jessdavidalmene',
    website: 'https://carelink-ph.com',
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'PHP', 'SQL', 'HTML/CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'React Native', 'Expo'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'MySQL', 'Figma', 'Vercel', 'Hostinger', 'Cloudinary', 'Laragon', 'VS Code'],
  },
];
