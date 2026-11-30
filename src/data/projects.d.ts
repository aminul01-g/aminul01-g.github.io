export interface Project {
  title: string;
  description: string;
  contribution?: string;
  results?: string;
  tags: string[];
  technologies: string[];
  github?: string;
  slug: string;
  thumbnail?: string;
  demoUrl?: string;
  featured?: boolean;
  date?: string;
  updatedAt?: string;
  role?: string;
  highlights?: string[];
  challenges?: string[];
  results?: string[];
  videoUrl?: string;
  caseStudy?: {
    problem: string;
    solution: string;
    impact: string;
  };
}

export const projects: Project[];
