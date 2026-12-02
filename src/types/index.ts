export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: 'web-app' | 'dashboard' | 'e-commerce';
  github: string;
  demo: string;
  features: string[];
  image?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools';
  proficiency: number;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}