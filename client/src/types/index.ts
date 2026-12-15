export type ProjectCategory = 'web' | 'mobile' | 'desktop' | 'api' | 'other';

export interface Project {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  category: ProjectCategory;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  images?: string[];
  featured: boolean;
  order: number;
  isOngoing: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'tools'
  | 'soft'
  | 'other';

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon?: string;
  yearsOfExperience?: number;
  order: number;
}

export type ExperienceType = 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';

export interface Experience {
  _id: string;
  company: string;
  position: string;
  location: string;
  type: ExperienceType;
  description: string;
  technologies: string[];
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  order: number;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProfileStat {
  value: string;
  label: string;
  icon: string;
}

export interface ServiceArea {
  title: string;
  description: string;
  icon: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface Profile {
  _id?: string;
  name: string;
  initials: string;
  headline: string;
  roles: string[];
  tagline: string;
  availabilityText: string;
  bio: string[];
  currentFocus: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl?: string;
  resumeUrl: string;
  heroTechStack: string[];
  stats: ProfileStat[];
  whatIDo: ServiceArea[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
