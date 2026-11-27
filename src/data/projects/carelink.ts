import type { Project } from '../../types/portfolio';

export const carelink: Project = {
  id: 'carelink',
  slug: 'carelink',
  repoName: 'lomi-10/carelink',
  title: 'CareLink',
  role: 'Full-Stack & Mobile Developer (Capstone)',
  period: '2025 – 2026',
  status: 'Deployed',
  shortDescription:
    'Rule-based domestic helper matching and verification platform built with React Native for both web and mobile.',
  introduction:
    'CareLink is a cross-platform domestic helper recruitment and verification platform developed in coordination with PESO Ormoc to replace manual logbook workflows. Instead of maintaining separate React and mobile codebases, the entire frontend is built with React Native (Expo) where each screen adapts its layout for both web browsers and Android mobile devices. It is actively maintained under an agile workflow with ongoing backend and security improvements.',
  highlights: [
    'Built a unified React Native (TypeScript) frontend with tailored web and mobile designs in every screen file, compiled to web on Vercel and Android APK via Expo EAS.',
    'Developed a custom vanilla PHP REST API locally using Laragon and deployed the backend folder to Hostinger.',
    'Designed a 61-table MySQL relational database managed in Hostinger phpMyAdmin supporting RBAC, digital NSRP registration, rule-based matching, and RA 10361 contract generation.',
    'Conducted system evaluations with PESO Ormoc personnel and iterated on admin portals and verification workflows based on real feedback.',
  ],
  architecture: [
    { label: 'Frontend (Web & Mobile)', detail: 'React Native (Expo / TypeScript) deployed on Vercel & Android APK' },
    { label: 'Backend API', detail: 'Vanilla PHP folder hosted on Hostinger (developed locally with Laragon)' },
    { label: 'Database', detail: 'MySQL (61 tables) managed via Hostinger phpMyAdmin' },
    { label: 'Domain & Media', detail: 'Custom domain via Hostinger, media storage via Cloudinary, source on GitHub' },
  ],
  techStack: ['TypeScript', 'React Native (Web & Mobile)', 'Expo', 'PHP', 'MySQL', 'Laragon'],
  repoUrl: 'https://github.com/lomi-10/carelink',
  liveUrl: 'https://carelink-ph.com',
  // Drop your CapCut video in public/projects/carelink/promo.mp4 OR paste a Cloudinary .mp4 URL here:
  videoUrl: 'https://drive.google.com/file/d/1fyxAK-bRY_0sOceqBJuNImfNvcTFK9gX/preview',
  previews: [
    {
      title: 'Web Application Landing Page',
      caption: 'Desktop-tailored React Native web layout for PESO verification and management.',
      imageUrl: '/projects/carelink/preview-web.png',
      platform: 'Web',
    },
    {
      title: 'Android Mobile Application',
      caption: 'Mobile-tailored React Native layout compiled via Expo EAS for employers and helpers.',
      imageUrl: '/projects/carelink/preview-mobile.png',
      platform: 'Mobile',
    },
  ],
};
