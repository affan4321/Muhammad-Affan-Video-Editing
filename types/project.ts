export type ProjectCategory =
  | 'Video Editing'
  | 'Motion Graphics'
  | 'Branding'
  | 'Posters'
  | 'Social Media'
  | 'UI/UX'
  | 'Other Creative Work';

export interface Project {
  title: string;
  slug: string;
  category: ProjectCategory;
  tags: string[];
  year: number;
  description: string;
  brief?: string;
  process?: string[];
  deliverables?: string[];
  featured: boolean;
  cover: string;
  thumbnail: string;
  gallery: string[];
  videos?: {
    preview?: string;
    showcase?: string;
  };
  relatedProjects?: string[];
}

export interface ProjectIndex {
  projects: Project[];
  lastUpdated: string;
}
