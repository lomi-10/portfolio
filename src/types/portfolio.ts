export type ProjectStatus = 'Deployed' | 'In Development';

export interface ProjectPreview {
  title: string;
  caption: string;
  imageUrl: string;
  platform: 'Web' | 'Mobile';
}

export interface ProjectArchitecture {
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  repoName: string;
  title: string;
  role: string;
  period: string;
  status: ProjectStatus;
  shortDescription: string;
  introduction: string;
  highlights: string[];
  architecture: ProjectArchitecture[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  previews: ProjectPreview[];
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
