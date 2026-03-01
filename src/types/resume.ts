export type TemplateId = 'modern' | 'minimal' | 'sidebar' | 'compact' | 'brutalism' | 'neo-brutalism' | 'glassmorphism' | 'gradient' | 'retro' | 'corporate' | 'creative' | 'minimalist' | 'hacker' | 'academic' | 'executive' | 'startup' | 'print-friendly' | 'infographic' | 'timeline' | 'elegant' | 'neon' | 'nordic' | 'luxury' | 'vibrant' | 'zen' | 'bold' | 'ethereal' | 'tech' | 'vogue' | 'minimalist-pro' | 'executive-plus' | 'creative-modern' | 'elegant-serif' | 'dark-professional' | 'clean-professional' | 'two-column-pro' | 'header-focus' | 'classic-professional' | 'sleek-professional' | 'bold-modern' | 'professional-dark' | 'premium-executive' | 'corporate-blue' | 'modern-elegant' | 'simple-clean' | 'professional-minimal' | 'lavender-professional' | 'clean-corporate' | 'sage-professional' | 'plum-professional' | 'midnight-professional' | 'gold-premium' | 'teal-professional' | 'fresh-green' | 'steel-blue' | 'ocean-blue' | 'maroon-professional' | 'coral-professional' | 'violet-professional' | 'ultra-neo-brutalism' | 'quantum-glassmorphism' | 'cyberpunk-ai' | 'hyper-minimal-bento' | 'dark-matter-luxury' | 'aurora-gradient' | 'holographic-future' | 'supreme-motion' | 'elite-monochrome' | 'titan-saa' | 'neon-grid-matrix' | 'obsidian-premium' | 'liquid-metal' | 'plasma-glow' | 'infinity-scroll' | 'cosmic-parallax' | 'velvet-shadow' | 'frosted-neon-glass' | 'apex-developer' | 'galaxy-warp' | 'executive-prime' | 'obsidian-elite' | 'apex-corporate' | 'titanium-minimal' | 'monarch-professional' | 'quantum-cv' | 'prestige-black' | 'royal-grid' | 'zenith-one-page' | 'atlas-executive' | 'platinum-profile' | 'dark-matter-cv' | 'nova-career' | 'infinity-clean' | 'summit-pro-resume' | 'aurora-modern-cv' | 'elite-sidebar' | 'sovereign-classic' | 'visionary-portfolio' | 'empire-executive';

export interface SocialLinks {
  linkedin: string;
  github: string;
  twitter: string;
  instagram: string;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  jobTitle: string;
  summary: string;
  photoUrl: string;
  socialLinks: SocialLinks;
  dateOfBirth: string;
  nationality: string;
  visaStatus: string;
  driverLicense: string;
  expectedSalary: string;
  availabilityDate: string;
  linkedin: string; // Direct linkedin URL field
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  twitter: string;
  instagram: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  employmentType: string; // full-time, part-time, contract, internship
  companyUrl: string;
  highlights: string[]; // bullet points for achievements
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  gpa: string;
  schoolUrl: string;
  coursework: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  category: string; // e.g., "Programming Languages", "Frameworks", "Tools"
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate: string;
  credentialId: string;
  link: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
  technologies: string[]; // tech stack used
  startDate: string;
  endDate: string;
  role: string;
}

export interface Volunteer {
  id: string;
  organization: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Interest {
  id: string;
  name: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export interface ResumeData {
  id: string;
  title: string;
  template: TemplateId;
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications: Certification[];
  awards: Award[];
  projects: Project[];
  customSections: CustomSection[];
  interests: Interest[];
  volunteer: Volunteer[];
  updatedAt: string;
}

export interface ResumeState {
  resumes: ResumeData[];
  currentResume: ResumeData | null;
  setResumes: (resumes: ResumeData[]) => void;
  setCurrentResume: (resume: ResumeData | null) => void;
  updateCurrentResume: (updates: Partial<ResumeData>) => void;
  addResume: (resume: ResumeData) => void;
  deleteResume: (id: string) => void;
}
