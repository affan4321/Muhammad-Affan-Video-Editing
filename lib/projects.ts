import { Project } from '@/types/project';

const ASSET_BASE_URL = 'https://videoassets.smaffan.com/projects';

export async function getAllProjects(): Promise<Project[]> {
  try {
    // Try to fetch from Cloudflare R2 first
    const response = await fetch(`${ASSET_BASE_URL}/index.json`, {
      // @ts-ignore - Next.js extends fetch with next option
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (response.ok) {
      const data = await response.json();
      return data.projects || [];
    }
  } catch (error) {
    console.error('Error fetching projects from R2, using local data:', error);
  }

  // Fallback to local projects data
  try {
    const localProjects = await import('@/projects/index.json');
    return localProjects.default.projects as Project[] || [];
  } catch (error) {
    console.error('Error loading local projects:', error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const response = await fetch(`${ASSET_BASE_URL}/${slug}/project.json`, {
      // @ts-ignore - Next.js extends fetch with next option
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching project:', error);
    return null;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const allProjects = await getAllProjects();
  return allProjects.filter((project) => project.featured);
}

export async function getProjectsByCategory(category: string): Promise<Project[]> {
  const allProjects = await getAllProjects();
  return allProjects.filter((project) => project.category === category);
}

export function getProjectAssetUrl(projectSlug: string, assetPath: string): string {
  return `${ASSET_BASE_URL}/${projectSlug}/${assetPath}`;
}

export function searchProjects(projects: Project[], query: string): Project[] {
  const lowercaseQuery = query.toLowerCase();
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(lowercaseQuery) ||
      project.description.toLowerCase().includes(lowercaseQuery) ||
      project.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
}

export function filterProjectsByCategory(projects: Project[], category: string): Project[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

export function filterProjectsByTags(projects: Project[], tags: string[]): Project[] {
  if (tags.length === 0) return projects;
  return projects.filter((project) =>
    tags.some((tag) => project.tags.includes(tag))
  );
}

export function sortProjects(projects: Project[], sortBy: 'newest' | 'oldest' | 'category'): Project[] {
  const sorted = [...projects];
  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => b.year - a.year);
    case 'oldest':
      return sorted.sort((a, b) => a.year - b.year);
    case 'category':
      return sorted.sort((a, b) => a.category.localeCompare(b.category));
    default:
      return sorted;
  }
}
