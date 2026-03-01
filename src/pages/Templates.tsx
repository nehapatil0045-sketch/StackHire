import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResumeStore, createDefaultResume } from '../store/useResumeStore';
import { ResumePreview } from '../components/preview/ResumePreview';
import { Button } from '../components/ui/Button';
import { TemplateId, ResumeData } from '../types/resume';
import { cn } from '../lib/utils';
import { Plus, Eye, Search } from 'lucide-react';

const templateInfo: {
    id: TemplateId;
    name: string;
    description: string;
    color: string;
    tags: string[];
}[] = [
        {
            id: 'modern',
            name: 'Modern',
            description: 'Bold and structured layout with colorful accent blocks, thick borders, and a two-column grid.',
            color: 'bg-brutal-yellow',
            tags: ['Professional', 'Bold', 'Two-Column'],
        },
        {
            id: 'minimal',
            name: 'Minimal',
            description: 'Clean, centered design with generous whitespace and simple typography.',
            color: 'bg-brutal-blue',
            tags: ['Clean', 'Elegant', 'Simple'],
        },
        {
            id: 'sidebar',
            name: 'Sidebar',
            description: 'Classic two-column layout with a dark sidebar for contact and skills.',
            color: 'bg-brutal-black',
            tags: ['Classic', 'Two-Column', 'Dark'],
        },
        {
            id: 'compact',
            name: 'Compact',
            description: 'Space-efficient design that fits more content. Perfect for extensive experience.',
            color: 'bg-brutal-green',
            tags: ['Dense', 'Efficient', 'Detailed'],
        },
        {
            id: 'brutalism',
            name: 'Brutalism',
            description: 'Raw, aggressive design with monospace typography and code-style headers.',
            color: 'bg-black',
            tags: ['Raw', 'Aggressive', 'Monospace'],
        },
        {
            id: 'neo-brutalism',
            name: 'Neo-Brutal',
            description: 'Colorful and playful with pastel backgrounds, rounded corners, and emoji headers.',
            color: 'bg-[#FF6B6B]',
            tags: ['Colorful', 'Playful', 'Rounded'],
        },
        {
            id: 'glassmorphism',
            name: 'Glass',
            description: 'Stunning frosted glass effect with gradient backgrounds and translucent cards.',
            color: 'bg-[#667eea]',
            tags: ['Glass', 'Gradient', 'Modern'],
        },
        {
            id: 'gradient',
            name: 'Gradient',
            description: 'Smooth dark-to-teal gradient header with clean white body and progress bars.',
            color: 'bg-[#2C5364]',
            tags: ['Smooth', 'Professional', 'Elegant'],
        },
        {
            id: 'retro',
            name: 'Retro',
            description: 'Vintage aesthetic with cream parchment background and serif typography.',
            color: 'bg-[#8B4513]',
            tags: ['Vintage', 'Serif', 'Classic'],
        },
        {
            id: 'corporate',
            name: 'Corporate',
            description: 'Professional blue/gray design with clean sections. Perfect for corporate jobs.',
            color: 'bg-[#1e3a5f]',
            tags: ['Corporate', 'Professional', 'Blue'],
        },
        {
            id: 'creative',
            name: 'Creative',
            description: 'Colorful and artistic with vibrant gradients and playful cards.',
            color: 'bg-[#FF6B6B]',
            tags: ['Creative', 'Artistic', 'Colorful'],
        },
        {
            id: 'minimalist',
            name: 'Minimalist',
            description: 'Ultra-clean black & white design with generous whitespace and elegant typography.',
            color: 'bg-gray-500',
            tags: ['Minimal', 'Clean', 'B&W'],
        },
        {
            id: 'hacker',
            name: 'Hacker',
            description: 'Terminal/code aesthetic with green-on-black theme and command-line interface.',
            color: 'bg-green-600',
            tags: ['Hacker', 'Terminal', 'Code'],
        },
        {
            id: 'academic',
            name: 'Academic',
            description: 'Scholarly formal design with serif fonts and academic structure.',
            color: 'bg-gray-700',
            tags: ['Academic', 'Formal', 'Scholarly'],
        },
        {
            id: 'executive',
            name: 'Executive',
            description: 'Elegant premium design with gold accents and serif typography.',
            color: 'bg-[#d4af37]',
            tags: ['Executive', 'Premium', 'Gold'],
        },
        {
            id: 'startup',
            name: 'Startup',
            description: 'Modern tech startup vibe with indigo theme and "Open to Work" badge.',
            color: 'bg-indigo-600',
            tags: ['Startup', 'Tech', 'Modern'],
        },
        {
            id: 'print-friendly',
            name: 'Print',
            description: 'Ink-saving design optimized for printing. Clean and minimal.',
            color: 'bg-gray-400',
            tags: ['Print', 'Ink-saving', 'Minimal'],
        },
        {
            id: 'infographic',
            name: 'Infographic',
            description: 'Visual-heavy design with icons, colored accents, and modern layout.',
            color: 'bg-[#e11d48]',
            tags: ['Visual', 'Icons', 'Modern'],
        },
        {
            id: 'timeline',
            name: 'Timeline',
            description: 'Chronological layout with vertical timeline and clear date markers.',
            color: 'bg-gray-600',
            tags: ['Timeline', 'Chronological', 'Clean'],
        },
        {
            id: 'elegant',
            name: 'Elegant',
            description: 'Sophisticated design with serif fonts and soft cream colors.',
            color: 'bg-[#f5f0e8]',
            tags: ['Elegant', 'Sophisticated', 'Serif'],
        },
        {
            id: 'neon',
            name: 'Neon',
            description: 'Cyberpunk neon glow with magenta and cyan accents.',
            color: 'bg-[#0a0a0f]',
            tags: ['Cyberpunk', 'Neon', 'Glow'],
        },
        {
            id: 'nordic',
            name: 'Nordic',
            description: 'Clean Scandinavian minimalist with generous whitespace.',
            color: 'bg-[#f8f8f8]',
            tags: ['Nordic', 'Minimal', 'Scandinavian'],
        },
        {
            id: 'luxury',
            name: 'Luxury',
            description: 'Premium dark theme with gold accents and elegant typography.',
            color: 'bg-[#1a1a1a]',
            tags: ['Luxury', 'Premium', 'Gold'],
        },
        {
            id: 'vibrant',
            name: 'Vibrant',
            description: 'Bold colorful geometric shapes with vibrant accents.',
            color: 'bg-[#FF6B6B]',
            tags: ['Vibrant', 'Colorful', 'Geometric'],
        },
        {
            id: 'zen',
            name: 'Zen',
            description: 'Calm nature-inspired design with soft green tones.',
            color: 'bg-[#e8efe5]',
            tags: ['Zen', 'Calm', 'Nature'],
        },
        {
            id: 'bold',
            name: 'Bold',
            description: 'High contrast with heavy typography and black/yellow.',
            color: 'bg-black',
            tags: ['Bold', 'High-Contrast', 'Heavy'],
        },
        {
            id: 'ethereal',
            name: 'Ethereal',
            description: 'Dreamy soft pastel colors with elegant borders.',
            color: 'bg-[#fdfbf7]',
            tags: ['Ethereal', 'Dreamy', 'Pastel'],
        },
        {
            id: 'tech',
            name: 'Tech',
            description: 'Modern tech IDE look with dark theme and code syntax.',
            color: 'bg-[#0f172a]',
            tags: ['Tech', 'IDE', 'Code'],
        },
        {
            id: 'vogue',
            name: 'Vogue',
            description: 'High fashion magazine style with elegant serif fonts.',
            color: 'bg-[#fafafa]',
            tags: ['Vogue', 'Fashion', 'Magazine'],
        },
        {
            id: 'minimalist-pro',
            name: 'Minimalist Pro',
            description: 'Clean and modern design with subtle gray accents.',
            color: 'bg-gray-100',
            tags: ['Minimal', 'Clean', 'Modern'],
        },
        {
            id: 'executive-plus',
            name: 'Executive Plus',
            description: 'Premium dark theme with gold accents for executives.',
            color: 'bg-slate-800',
            tags: ['Executive', 'Premium', 'Dark'],
        },
        {
            id: 'creative-modern',
            name: 'Creative Modern',
            description: 'Colorful gradient design for creative professionals.',
            color: 'bg-gradient-to-r from-pink-500 to-purple-500',
            tags: ['Creative', 'Gradient', 'Colorful'],
        },
        {
            id: 'elegant-serif',
            name: 'Elegant Serif',
            description: 'Classic serif typography with gold accents.',
            color: 'bg-[#fdfbf7]',
            tags: ['Serif', 'Classic', 'Elegant'],
        },
        {
            id: 'dark-professional',
            name: 'Dark Professional',
            description: 'Professional dark theme with modern styling.',
            color: 'bg-[#1a1a2e]',
            tags: ['Dark', 'Professional', 'Modern'],
        },
        {
            id: 'clean-professional',
            name: 'Clean Pro',
            description: 'Simple and clean professional design.',
            color: 'bg-white',
            tags: ['Clean', 'Simple', 'Professional'],
        },
        {
            id: 'two-column-pro',
            name: 'Two Column Pro',
            description: 'Professional sidebar layout with dark side.',
            color: 'bg-slate-800',
            tags: ['Two-Column', 'Sidebar', 'Professional'],
        },
        {
            id: 'header-focus',
            name: 'Header Focus',
            description: 'Bold header with large typography.',
            color: 'bg-black',
            tags: ['Bold', 'Header', 'Modern'],
        },
        {
            id: 'classic-professional',
            name: 'Classic Pro',
            description: 'Traditional professional layout.',
            color: 'bg-gray-100',
            tags: ['Classic', 'Traditional', 'Professional'],
        },
        {
            id: 'sleek-professional',
            name: 'Sleek Pro',
            description: 'Modern design with blue accents.',
            color: 'bg-blue-600',
            tags: ['Sleek', 'Modern', 'Blue'],
        },
        {
            id: 'bold-modern',
            name: 'Bold Modern',
            description: 'Bold typography with modern styling.',
            color: 'bg-gray-900',
            tags: ['Bold', 'Modern', 'Typography'],
        },
        {
            id: 'professional-dark',
            name: 'Professional Dark',
            description: 'Dark theme with cyan accents.',
            color: 'bg-slate-900',
            tags: ['Dark', 'Professional', 'Cyan'],
        },
        {
            id: 'premium-executive',
            name: 'Premium Executive',
            description: 'Executive gold accent premium theme.',
            color: 'bg-slate-800',
            tags: ['Executive', 'Premium', 'Gold'],
        },
        {
            id: 'corporate-blue',
            name: 'Corporate Blue',
            description: 'Professional corporate blue theme.',
            color: 'bg-blue-800',
            tags: ['Corporate', 'Blue', 'Professional'],
        },
        {
            id: 'modern-elegant',
            name: 'Modern Elegant',
            description: 'Modern elegant design with clean lines.',
            color: 'bg-gray-50',
            tags: ['Modern', 'Elegant', 'Clean'],
        },
        {
            id: 'simple-clean',
            name: 'Simple Clean',
            description: 'Simple clean layout for professionals.',
            color: 'bg-white',
            tags: ['Simple', 'Clean', 'Minimal'],
        },
        {
            id: 'professional-minimal',
            name: 'Professional Minimal',
            description: 'Minimal indigo accent professional.',
            color: 'bg-indigo-50',
            tags: ['Professional', 'Minimal', 'Indigo'],
        },
        {
            id: 'lavender-professional',
            name: 'Lavender Pro',
            description: 'Lavender professional elegant theme.',
            color: 'bg-purple-100',
            tags: ['Lavender', 'Professional', 'Elegant'],
        },
        {
            id: 'clean-corporate',
            name: 'Clean Corporate',
            description: 'Clean corporate style professional.',
            color: 'bg-slate-100',
            tags: ['Clean', 'Corporate', 'Professional'],
        },
        {
            id: 'sage-professional',
            name: 'Sage Professional',
            description: 'Sage green accent professional theme.',
            color: 'bg-emerald-50',
            tags: ['Sage', 'Professional', 'Green'],
        },
        {
            id: 'plum-professional',
            name: 'Plum Professional',
            description: 'Rose plum accent professional theme.',
            color: 'bg-rose-100',
            tags: ['Plum', 'Professional', 'Rose'],
        },
        {
            id: 'midnight-professional',
            name: 'Midnight Professional',
            description: 'Midnight dark professional theme.',
            color: 'bg-gray-900',
            tags: ['Midnight', 'Dark', 'Professional'],
        },
        {
            id: 'gold-premium',
            name: 'Gold Premium',
            description: 'Gold premium accent elegant theme.',
            color: 'bg-amber-100',
            tags: ['Gold', 'Premium', 'Amber'],
        },
        {
            id: 'teal-professional',
            name: 'Teal Professional',
            description: 'Teal professional modern theme.',
            color: 'bg-teal-50',
            tags: ['Teal', 'Professional', 'Modern'],
        },
        {
            id: 'fresh-green',
            name: 'Fresh Green',
            description: 'Fresh green accent natural theme.',
            color: 'bg-green-50',
            tags: ['Green', 'Fresh', 'Natural'],
        },
        {
            id: 'steel-blue',
            name: 'Steel Blue',
            description: 'Steel blue professional theme.',
            color: 'bg-blue-100',
            tags: ['Steel', 'Blue', 'Professional'],
        },
        {
            id: 'ocean-blue',
            name: 'Ocean Blue',
            description: 'Ocean blue accent modern theme.',
            color: 'bg-cyan-50',
            tags: ['Ocean', 'Blue', 'Modern'],
        },
        {
            id: 'maroon-professional',
            name: 'Maroon Professional',
            description: 'Maroon professional elegant theme.',
            color: 'bg-red-100',
            tags: ['Maroon', 'Professional', 'Red'],
        },
        {
            id: 'coral-professional',
            name: 'Coral Professional',
            description: 'Coral accent professional theme.',
            color: 'bg-orange-100',
            tags: ['Coral', 'Professional', 'Orange'],
        },
        {
            id: 'violet-professional',
            name: 'Violet Professional',
            description: 'Violet accent professional theme.',
            color: 'bg-violet-100',
            tags: ['Violet', 'Professional', 'Purple'],
        },
        {
            id: 'ultra-neo-brutalism',
            name: 'Ultra Neo-Brutalism 2.0',
            description: 'Bold brutalist design with vibrant colors.',
            color: 'bg-red-500',
            tags: ['Neo-Brutalism', 'Bold', 'Colorful'],
        },
        {
            id: 'quantum-glassmorphism',
            name: 'Quantum Glassmorphism',
            description: 'Modern glassmorphism with quantum gradient.',
            color: 'bg-gradient-to-br from-purple-900 to-black',
            tags: ['Glassmorphism', 'Quantum', 'Modern'],
        },
        {
            id: 'cyberpunk-ai',
            name: 'Cyberpunk AI Interface',
            description: 'Futuristic cyberpunk terminal aesthetic.',
            color: 'bg-[#0a0a0f]',
            tags: ['Cyberpunk', 'AI', 'Terminal'],
        },
        {
            id: 'hyper-minimal-bento',
            name: 'Hyper Minimal Bento Grid',
            description: 'Clean bento grid layout design.',
            color: 'bg-neutral-100',
            tags: ['Bento', 'Minimal', 'Grid'],
        },
        {
            id: 'dark-matter-luxury',
            name: 'Dark Matter Luxury UI',
            description: 'Luxurious dark matter premium theme.',
            color: 'bg-[#0d0d0d]',
            tags: ['Dark', 'Luxury', 'Premium'],
        },
        {
            id: 'aurora-gradient',
            name: 'Aurora Gradient System',
            description: 'Aurora borealis inspired gradient.',
            color: 'bg-gradient-to-br from-indigo-900 to-pink-800',
            tags: ['Aurora', 'Gradient', 'Colorful'],
        },
        {
            id: 'holographic-future',
            name: 'Holographic Future UI',
            description: 'Holographic futuristic design.',
            color: 'bg-gradient-to-br from-cyan-400 to-purple-600',
            tags: ['Holographic', 'Future', 'Futuristic'],
        },
        {
            id: 'supreme-motion',
            name: 'Supreme Motion Interface',
            description: 'Motion-inspired modern interface.',
            color: 'bg-black',
            tags: ['Motion', 'Supreme', 'Modern'],
        },
        {
            id: 'elite-monochrome',
            name: 'Elite Monochrome Pro',
            description: 'Elite monochrome professional style.',
            color: 'bg-neutral-50',
            tags: ['Monochrome', 'Elite', 'Professional'],
        },
        {
            id: 'titan-saa',
            name: 'Titan SaaS Dashboard',
            description: 'SaaS dashboard inspired design.',
            color: 'bg-slate-900',
            tags: ['SaaS', 'Dashboard', 'Titan'],
        },
        {
            id: 'neon-grid-matrix',
            name: 'Neon Grid Matrix',
            description: 'Matrix-style neon grid theme.',
            color: 'bg-black',
            tags: ['Neon', 'Matrix', 'Grid'],
        },
        {
            id: 'obsidian-premium',
            name: 'Obsidian Premium UI',
            description: 'Obsidian dark premium theme.',
            color: 'bg-[#1a1a2e]',
            tags: ['Obsidian', 'Premium', 'Dark'],
        },
        {
            id: 'liquid-metal',
            name: 'Liquid Metal Interface',
            description: 'Metallic silver liquid effect.',
            color: 'bg-gradient-to-br from-slate-200 to-slate-400',
            tags: ['Metal', 'Liquid', 'Silver'],
        },
        {
            id: 'plasma-glow',
            name: 'Plasma Glow Design',
            description: 'Plasma glow gradient effect.',
            color: 'bg-[#0f0c29]',
            tags: ['Plasma', 'Glow', 'Gradient'],
        },
        {
            id: 'infinity-scroll',
            name: 'Infinity Scroll Experience',
            description: 'Colorful infinite gradient.',
            color: 'bg-gradient-to-r from-pink-300 to-indigo-300',
            tags: ['Infinity', 'Scroll', 'Colorful'],
        },
        {
            id: 'cosmic-parallax',
            name: 'Cosmic Parallax UI',
            description: 'Cosmic space parallax theme.',
            color: 'bg-gradient-to-b from-[#1e1e2f] to-[#0d0d1a]',
            tags: ['Cosmic', 'Parallax', 'Space'],
        },
        {
            id: 'velvet-shadow',
            name: 'Velvet Shadow System',
            description: 'Velvet dark shadow theme.',
            color: 'bg-gradient-to-br from-purple-900 to-slate-900',
            tags: ['Velvet', 'Shadow', 'Dark'],
        },
        {
            id: 'frosted-neon-glass',
            name: 'Frosted Neon Glass',
            description: 'Frosted glass neon effect.',
            color: 'bg-gradient-to-br from-cyan-200 to-purple-200',
            tags: ['Frosted', 'Neon', 'Glass'],
        },
        {
            id: 'apex-developer',
            name: 'Apex Developer Terminal',
            description: 'Developer terminal inspired theme.',
            color: 'bg-[#0d1117]',
            tags: ['Developer', 'Terminal', 'Apex'],
        },
        {
            id: 'galaxy-warp',
            name: 'Galaxy Warp Interface',
            description: 'Galaxy warp cosmic interface.',
            color: 'bg-gradient-to-br from-indigo-950 to-black',
            tags: ['Galaxy', 'Warp', 'Cosmic'],
        },
        {
            id: 'executive-prime',
            name: 'Executive Prime',
            description: 'Executive prime professional theme.',
            color: 'bg-gradient-to-br from-gray-100 to-gray-200',
            tags: ['Executive', 'Prime', 'Professional'],
        },
        {
            id: 'obsidian-elite',
            name: 'Obsidian Elite',
            description: 'Obsidian elite dark theme.',
            color: 'bg-[#0a0a0a]',
            tags: ['Obsidian', 'Elite', 'Dark'],
        },
        {
            id: 'apex-corporate',
            name: 'Apex Corporate',
            description: 'Apex corporate professional theme.',
            color: 'bg-blue-50',
            tags: ['Apex', 'Corporate', 'Professional'],
        },
        {
            id: 'titanium-minimal',
            name: 'Titanium Minimal',
            description: 'Titanium minimal clean design.',
            color: 'bg-white',
            tags: ['Titanium', 'Minimal', 'Clean'],
        },
        {
            id: 'monarch-professional',
            name: 'Monarch Professional',
            description: 'Monarch professional elegant theme.',
            color: 'bg-gradient-to-br from-amber-50 to-yellow-100',
            tags: ['Monarch', 'Professional', 'Elegant'],
        },
        {
            id: 'quantum-cv',
            name: 'Quantum CV',
            description: 'Quantum CV modern theme.',
            color: 'bg-gradient-to-br from-blue-900 to-indigo-950',
            tags: ['Quantum', 'CV', 'Modern'],
        },
        {
            id: 'prestige-black',
            name: 'Prestige Black',
            description: 'Prestige black elegant theme.',
            color: 'bg-black',
            tags: ['Prestige', 'Black', 'Elegant'],
        },
        {
            id: 'royal-grid',
            name: 'Royal Grid Resume',
            description: 'Royal grid resume theme.',
            color: 'bg-yellow-50',
            tags: ['Royal', 'Grid', 'Resume'],
        },
        {
            id: 'zenith-one-page',
            name: 'Zenith One-Page',
            description: 'Zenith one-page design.',
            color: 'bg-slate-50',
            tags: ['Zenith', 'One-Page', 'Clean'],
        },
        {
            id: 'atlas-executive',
            name: 'Atlas Executive',
            description: 'Atlas executive theme.',
            color: 'bg-gray-100',
            tags: ['Atlas', 'Executive', 'Professional'],
        },
        {
            id: 'platinum-profile',
            name: 'Platinum Profile',
            description: 'Platinum profile elegant theme.',
            color: 'bg-gradient-to-br from-gray-200 to-white',
            tags: ['Platinum', 'Profile', 'Elegant'],
        },
        {
            id: 'dark-matter-cv',
            name: 'Dark Matter CV',
            description: 'Dark matter CV theme.',
            color: 'bg-[#1a1a1a]',
            tags: ['Dark Matter', 'CV', 'Dark'],
        },
        {
            id: 'nova-career',
            name: 'Nova Career Sheet',
            description: 'Nova career sheet theme.',
            color: 'bg-gradient-to-r from-orange-400 to-pink-500',
            tags: ['Nova', 'Career', 'Colorful'],
        },
        {
            id: 'infinity-clean',
            name: 'Infinity Clean',
            description: 'Infinity clean design.',
            color: 'bg-white',
            tags: ['Infinity', 'Clean', 'Minimal'],
        },
        {
            id: 'summit-pro-resume',
            name: 'Summit Pro Resume',
            description: 'Summit pro resume theme.',
            color: 'bg-gradient-to-b from-gray-50 to-gray-200',
            tags: ['Summit', 'Pro', 'Resume'],
        },
        {
            id: 'aurora-modern-cv',
            name: 'Aurora Modern CV',
            description: 'Aurora modern CV theme.',
            color: 'bg-gradient-to-br from-violet-100 to-fuchsia-100',
            tags: ['Aurora', 'Modern', 'CV'],
        },
        {
            id: 'elite-sidebar',
            name: 'Elite Sidebar Layout',
            description: 'Elite sidebar layout theme.',
            color: 'bg-gray-50',
            tags: ['Elite', 'Sidebar', 'Layout'],
        },
        {
            id: 'sovereign-classic',
            name: 'Sovereign Classic',
            description: 'Sovereign classic theme.',
            color: 'bg-gray-100',
            tags: ['Sovereign', 'Classic', 'Traditional'],
        },
        {
            id: 'visionary-portfolio',
            name: 'Visionary Portfolio Resume',
            description: 'Visionary portfolio theme.',
            color: 'bg-gradient-to-br from-violet-600 to-indigo-700',
            tags: ['Visionary', 'Portfolio', 'Creative'],
        },
        {
            id: 'empire-executive',
            name: 'Empire Executive CV',
            description: 'Empire executive CV theme.',
            color: 'bg-gradient-to-br from-gray-900 to-black',
            tags: ['Empire', 'Executive', 'CV'],
        },
    ];

// Sample data for template previews
const sampleData: ResumeData = {
    id: 'preview-sample',
    title: 'Sample Resume',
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
            linkedin: 'https://linkedin.com/in/johndoe',
            github: 'https://github.com/johndoe',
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
            id: '1',
            company: 'Tech Corp',
            position: 'Senior Developer',
            location: 'San Francisco, CA',
            startDate: '2020-01',
            endDate: '',
            current: true,
            description: 'Led the development of a cloud-native platform using React and Node.js.',
            employmentType: 'Full-time',
            companyUrl: 'https://techcorp.com',
            highlights: ['Increased system performance by 40%'],
        },
        {
            id: '2',
            company: 'StartupXYZ',
            position: 'Full Stack Developer',
            location: 'Remote',
            startDate: '2018-06',
            endDate: '2019-12',
            current: false,
            description: 'Built and maintained multiple web applications serving 100K+ users.',
            employmentType: 'Full-time',
            companyUrl: '',
            highlights: [],
        },
    ],
    education: [
        {
            id: '1',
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
            coursework: ['Data Structures', 'Algorithms'],
        },
    ],
    skills: [
        { id: '1', name: 'React', level: 5, category: 'Frameworks' },
        { id: '2', name: 'TypeScript', level: 5, category: 'Programming' },
        { id: '3', name: 'Node.js', level: 4, category: 'Frameworks' },
        { id: '4', name: 'Python', level: 3, category: 'Programming' },
        { id: '5', name: 'AWS', level: 4, category: 'Tools' },
    ],
    languages: [
        { id: '1', name: 'English', proficiency: 'native' },
        { id: '2', name: 'Spanish', proficiency: 'intermediate' },
    ],
    certifications: [
        {
            id: '1',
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
            id: '1',
            title: 'Employee of the Year',
            issuer: 'Tech Corp',
            date: '2022-12',
            description: 'Recognized for outstanding performance.',
        },
    ],
    projects: [
        {
            id: '1',
            name: 'Open Source Library',
            description: 'A popular utility library for React developers.',
            link: 'https://github.com/johndoe/library',
            technologies: ['React', 'TypeScript'],
            startDate: '2021-01',
            endDate: '2021-06',
            role: 'Lead Developer',
        },
    ],
    customSections: [],
    interests: [{ id: '1', name: 'Photography' }],
    volunteer: [],
    updatedAt: new Date().toISOString(),
};

export const Templates = () => {
    const navigate = useNavigate();
    const { setCurrentResume, addResume } = useResumeStore();
    const [searchQuery, setSearchQuery] = useState('');

    const handleUseTemplate = (templateId: TemplateId) => {
        const newResume = {
            ...createDefaultResume(),
            template: templateId,
            title: `${templateInfo.find(t => t.id === templateId)?.name || 'New'} Resume`,
            updatedAt: new Date().toISOString(),
        };
        addResume(newResume);
        setCurrentResume(newResume);
        navigate(`/editor/${newResume.id}`);
    };

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl mb-3">Resume Templates</h1>
                <p className="text-lg font-medium opacity-60">
                    Choose from {templateInfo.length} unique design styles. Each template is fully customizable and PDF-ready.
                </p>
            </div>

            {/* Search */}
            <div className="max-w-md mx-auto">
                <div className="relative">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" />
                    <input
                        type="text"
                        placeholder="Search templates by name, description or tags..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 text-base border-4 border-black focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    />
                </div>
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {templateInfo.filter(t =>
                    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
                ).map((template) => (
                    <div
                        key={template.id}
                        className="brutal-card brutal-card-hover group flex flex-col"
                    >
                        {/* Template Preview */}
                        <div className="relative overflow-hidden border-b-4 border-black bg-gray-100" style={{ height: '320px' }}>
                            <div
                                className="origin-top-left pointer-events-none"
                                style={{
                                    transform: 'scale(0.35)',
                                    width: '800px',
                                    minHeight: '1123px',
                                }}
                            >
                                <ResumePreview
                                    data={{ ...sampleData, template: template.id }}
                                />
                            </div>
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="flex gap-3">
                                    <Button
                                        variant="primary"
                                        size="md"
                                        className="gap-2"
                                        onClick={() => handleUseTemplate(template.id)}
                                    >
                                        <Plus size={16} />
                                        Use Template
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Template Info */}
                        <div className="p-5 flex-1 flex flex-col">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={cn("w-4 h-4 border-2 border-black shrink-0", template.color)} />
                                <h3 className="text-xl font-display font-black uppercase tracking-tight">
                                    {template.name}
                                </h3>
                            </div>
                            <p className="text-sm font-medium opacity-60 mb-4 flex-1">
                                {template.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {template.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2 py-0.5 bg-black/5 border border-black/10 text-[10px] font-bold uppercase tracking-wider"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Button
                                variant="outline"
                                className="w-full gap-2"
                                onClick={() => handleUseTemplate(template.id)}
                            >
                                <Plus size={16} />
                                Create Resume with this Template
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
