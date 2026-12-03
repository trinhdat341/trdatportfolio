import { CaseStudy, ProjectCategory } from '../data/projects';

export function filterProjects(
  projects: CaseStudy[],
  category: ProjectCategory
): CaseStudy[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjects(
  projects: CaseStudy[],
  currentId: string
): { prev: CaseStudy | null; next: CaseStudy | null } {
  if (projects.length === 0) {
    return { prev: null, next: null };
  }
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  const prevIdx = (idx - 1 + projects.length) % projects.length;
  const nextIdx = (idx + 1) % projects.length;
  return {
    prev: projects[prevIdx],
    next: projects[nextIdx],
  };
}

export function getProjectById(
  projects: CaseStudy[],
  id: string | null
): CaseStudy | null {
  if (!id) return null;
  return projects.find((p) => p.id === id) ?? null;
}
