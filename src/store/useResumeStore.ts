import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, ResumeState } from '../types/resume';

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resumes: [],
      currentResume: null,
      setResumes: (resumes) => set({ resumes }),
      setCurrentResume: (resume) => set({ currentResume: resume }),
      updateCurrentResume: (updates) =>
        set((state) => ({
          currentResume: state.currentResume
            ? { ...state.currentResume, ...updates, updatedAt: new Date().toISOString() }
            : null,
        })),
      addResume: (resume) =>
        set((state) => {
          if (state.resumes.some((r) => r.id === resume.id)) return state;
          return { resumes: [...state.resumes, resume] };
        }),
      deleteResume: (id) =>
        set((state) => ({
          resumes: state.resumes.filter((r) => r.id !== id),
          currentResume: state.currentResume?.id === id ? null : state.currentResume,
        })),
    }),
    {
      name: 'brutal-cv-storage',
    }
  )
);

export const createDefaultResume = (): ResumeData => ({
  id: crypto.randomUUID(),
  title: 'My First Resume',
  template: 'modern',
  personalInfo: {
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 890',
    location: 'New York, NY',
    website: 'https://johndoe.com',
    jobTitle: 'Senior Software Engineer',
    summary: 'Experienced software engineer with a passion for building scalable web applications and leading high-performing teams.',
    photoUrl: '',
    socialLinks: {
      linkedin: '',
      github: '',
      twitter: '',
      instagram: '',
    },
    dateOfBirth: '',
    nationality: '',
    visaStatus: '',
    driverLicense: '',
    expectedSalary: '',
    availabilityDate: '',
    linkedin: '',
  },
  experiences: [
    {
      id: crypto.randomUUID(),
      company: 'Tech Corp',
      position: 'Senior Developer',
      location: 'San Francisco, CA',
      startDate: '2020-01',
      endDate: '',
      current: true,
      description: 'Led the development of a cloud-native platform using React and Node.js.',
      employmentType: 'Full-time',
      companyUrl: 'https://techcorp.com',
      highlights: ['Increased system performance by 40%', 'Led a team of 5 developers'],
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      school: 'University of Technology',
      degree: 'B.S. in Computer Science',
      fieldOfStudy: 'Computer Science',
      location: 'Boston, MA',
      startDate: '2015-09',
      endDate: '2019-05',
      current: false,
      description: 'Graduated with honors.',
      gpa: '3.8/4.0',
      schoolUrl: 'https://university.edu',
      coursework: ['Data Structures', 'Algorithms', 'Machine Learning'],
    },
  ],
  skills: [
    { id: crypto.randomUUID(), name: 'React', level: 5, category: 'Frameworks' },
    { id: crypto.randomUUID(), name: 'TypeScript', level: 5, category: 'Programming' },
    { id: crypto.randomUUID(), name: 'Node.js', level: 4, category: 'Frameworks' },
  ],
  languages: [
    { id: crypto.randomUUID(), name: 'English', proficiency: 'native' },
    { id: crypto.randomUUID(), name: 'Spanish', proficiency: 'intermediate' },
  ],
  certifications: [
    {
      id: crypto.randomUUID(),
      name: 'AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-01',
      expiryDate: '2026-01',
      credentialId: 'AWS-123456',
      link: 'https://aws.com/verify',
    },
  ],
  awards: [
    {
      id: crypto.randomUUID(),
      title: 'Employee of the Year',
      issuer: 'Tech Corp',
      date: '2022-12',
      description: 'Recognized for outstanding performance and leadership.',
    },
  ],
  projects: [
    {
      id: crypto.randomUUID(),
      name: 'Open Source Library',
      description: 'A popular utility library for React developers.',
      link: 'https://github.com/johndoe/library',
      technologies: ['React', 'TypeScript', 'Webpack'],
      startDate: '2021-01',
      endDate: '2021-06',
      role: 'Lead Developer',
    },
  ],
  customSections: [],
  interests: [
    { id: crypto.randomUUID(), name: 'Photography' },
    { id: crypto.randomUUID(), name: 'Hiking' },
  ],
  volunteer: [
    {
      id: crypto.randomUUID(),
      organization: 'Local Food Bank',
      role: 'Volunteer',
      location: 'New York, NY',
      startDate: '2020-01',
      endDate: '',
      current: true,
      description: 'Helping with food distribution and sorting donations.',
    },
  ],
  updatedAt: new Date().toISOString(),
});
