export type ProjectCategory =
  | 'All'
  | 'E-Commerce'
  | 'SaaS'
  | 'Portfolio'
  | 'Landing Page'
  | 'Dashboard'
  | 'Other';

export interface Project {
  id: string;
  title: string;
  slug?: string;
  category: ProjectCategory;
  description: string;
  image: string;
  liveUrl: string;
  tags?: string[];
  metrics?: string;
  status: 'completed' | 'in-progress';
  progress?: number;
  stage?: string;
}

export interface ApiProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription?: string | null;
  description?: string | null;
  mainImage: string;
  liveUrl?: string | null;
  technologies?: string[] | null;
  metrics?: string | null;
  progress?: number | null;
  stage?: string | null;
}

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'SaaS',
  'E-Commerce',
  'Landing Page',
  'Dashboard',
];
