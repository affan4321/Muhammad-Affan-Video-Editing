import { Project } from '@/types/project';
import { getDirectDownloadUrl, getDriveVideoUrl, getDriveThumbnailUrl } from './google-drive';

export async function getAllProjects(): Promise<Project[]> {
  // Use local projects data only
  try {
    const localProjects = await import('@/projects/index.json');
    const projects = localProjects.default.projects as Project[] || [];
    
    // Convert Drive file IDs to direct URLs
    return projects.map(project => ({
      ...project,
      cover: project.cover.startsWith('http') ? project.cover : getDriveThumbnailUrl(project.cover),
      thumbnail: project.thumbnail.startsWith('http') ? project.thumbnail : getDriveThumbnailUrl(project.thumbnail),
      gallery: project.gallery.map(img => img.startsWith('http') ? img : getDriveThumbnailUrl(img)),
      videos: project.videos ? {
        preview: project.videos.preview && project.videos.preview.startsWith('http') 
          ? project.videos.preview 
          : (project.videos.preview ? getDriveVideoUrl(project.videos.preview) : ''),
        showcase: project.videos.showcase && project.videos.showcase.startsWith('http')
          ? project.videos.showcase
          : (project.videos.showcase ? getDriveVideoUrl(project.videos.showcase) : ''),
      } : undefined,
    }));
  } catch (error) {
    console.error('Error loading local projects:', error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const allProjects = await getAllProjects();
  return allProjects.find((project) => project.slug === slug) || null;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const allProjects = await getAllProjects();
  return allProjects.filter((project) => project.featured);
}

export async function getProjectsByCategory(category: string): Promise<Project[]> {
  const allProjects = await getAllProjects();
  return allProjects.filter((project) => project.category === category);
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
