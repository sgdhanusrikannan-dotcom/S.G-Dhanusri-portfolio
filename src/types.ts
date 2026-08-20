export interface SkillItem {
  id: string;
  name: string;
  category: 'Video Editing' | 'Graphic Design' | 'AI & Tools' | 'Branding & Marketing';
  level: number; // 0 - 100
  experience: string;
  iconName: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI Video' | 'Video Editing' | 'Graphic Design' | 'Branding' | 'Social Media';
  shortDesc: string;
  fullDesc: string;
  features: string[];
  toolsUsed: string[];
  imageUrl: string;
  videoPreviewUrl?: string;
  liveUrl?: string;
  githubOrAssetUrl?: string;
  clientType?: string;
  stats?: { label: string; value: string }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade?: string;
  status: 'In Progress' | 'Completed';
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  skillsGained: string[];
  verificationUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
