export type ProjectStatus = 'Completed' | 'In Development';

export interface Project {
  id: string;
  title: string;
  role: string;
  period: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  summary: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    website: string;
  };
}
