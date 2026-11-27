import { carelink } from './carelink';
import { homifind } from './homifind';
import type { Project } from '../../types/portfolio';

export const projects: Project[] = [carelink, homifind];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
