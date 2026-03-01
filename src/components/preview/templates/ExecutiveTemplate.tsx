import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const ExecutiveTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 min-h-[1123px] font-sans">
            <div className="bg-white shadow-2xl m-8">
                {/* Gold header */}
                <header className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 opacity-10" style={{ background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)' }} />
                    <div className="relative z-10">
                        <p className="text-[#d4af37] uppercase tracking-[0.3em] text-xs mb-2">Executive Resume</p>
                        <h1 className="text-5xl font-serif font-light tracking-wide mb-3">{personalInfo.fullName}</h1>
                        <p className="text-xl text-gray-300 mb-6 tracking-wide">{personalInfo.jobTitle}</p>
                        <div className="flex gap-8 text-sm text-gray-400">
                            {personalInfo.email && <span className="flex items-center gap-2"><Mail size={14} className="text-[#d4af37]" /> {personalInfo.email}</span>}
                            {personalInfo.phone && <span className="flex items-center gap-2"><Phone size={14} className="text-[#d4af37]" /> {personalInfo.phone}</span>}
                            {personalInfo.location && <span className="flex items-center gap-2"><MapPin size={14} className="text-[#d4af37]" /> {personalInfo.location}</span>}
                        </div>
                    </div>
                </header>

                <div className="p-12">
                    {personalInfo.summary && (
                        <section className="mb-10">
                            <p className="text-lg leading-relaxed text-gray-600 italic border-l-4 border-[#d4af37] pl-6">
                                "{personalInfo.summary}"
                            </p>
                        </section>
                    )}

                    {experiences.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-[#1a1a2e] mb-6 flex items-center gap-3">
                                <span className="w-8 h-0.5 bg-[#d4af37]" /> Professional Experience
                            </h2>
                            <div className="space-y-8">
                                {experiences.map((exp) => (
                                    <div key={exp.id} className="flex gap-6">
                                        <div className="w-32 text-sm text-gray-500 shrink-0 pt-1">
                                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold text-[#1a1a2e]">{exp.position}</h3>
                                            <p className="text-[#d4af37] font-medium mb-2">{exp.company}</p>
                                            <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="grid grid-cols-3 gap-10">
                        <section className="col-span-2">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-[#1a1a2e] mb-6 flex items-center gap-3">
                                <span className="w-8 h-0.5 bg-[#d4af37]" /> Education
                            </h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="mb-4">
                                    <h3 className="font-semibold">{edu.degree}</h3>
                                    <p className="text-gray-600">{edu.school}</p>
                                    <p className="text-xs text-gray-400">{edu.startDate} — {edu.endDate}</p>
                                </div>
                            ))}
                        </section>
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-[#1a1a2e] mb-6 flex items-center gap-3">
                                <span className="w-8 h-0.5 bg-[#d4af37]" /> Expertise
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="px-3 py-1 bg-[#1a1a2e] text-white text-xs">{skill.name}</span>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-10 mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    {personalInfo?.linkedin && <span><strong>LinkedIn:</strong> {personalInfo.linkedin}</span>}
                    {personalInfo?.socialLinks?.github && <span><strong>GitHub:</strong> {personalInfo.socialLinks.github}</span>}
                    {personalInfo?.dateOfBirth && <span><strong>DOB:</strong> {personalInfo.dateOfBirth}</span>}
                    {personalInfo?.nationality && <span><strong>Nationality:</strong> {personalInfo.nationality}</span>}
                    {personalInfo?.visaStatus && <span><strong>Visa:</strong> {personalInfo.visaStatus}</span>}
                    {personalInfo?.expectedSalary && <span><strong>Expected Salary:</strong> {personalInfo.expectedSalary}</span>}
                </div>
            </div>
        
            {/* INJECTED SECTIONS */}
            {projects && projects.length > 0 && !false && (
                <div className="mb-10 mb-6">
                    <h2 className="text-xl font-bold mb-4">Projects</h2>
                    <div className="space-y-4">
                        {projects.map((proj, idx) => (
                            <div key={idx} className="mb-4">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-semibold text-gray-800">{proj.name}</h3>
                                    {proj.link && <a href={proj.link} className="text-sm text-blue-600 underline" target="_blank" rel="noreferrer">View</a>}
                                </div>
                                {proj.technologies && proj.technologies.length > 0 && <p className="text-xs text-gray-500 mb-1">{proj.technologies.join(', ')}</p>}
                                <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {customSections && customSections.length > 0 && !false && (
                <>
                    {customSections.map((section, idx) => (
                        <div key={idx} className="mb-10 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-10 mb-6">
                    <h2 className="text-xl font-bold mb-4">Volunteer Work</h2>
                    <div className="space-y-4">
                        {volunteer.map((vol, idx) => (
                            <div key={idx} className="mb-4">
                                <h3 className="font-semibold text-gray-800">{vol.role}</h3>
                                <p className="text-sm text-gray-600">{vol.organization} | {vol.startDate} - {vol.current ? 'Present' : vol.endDate}</p>
                                <p className="text-sm text-gray-600 leading-relaxed mt-1">{vol.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {certifications && certifications.length > 0 && !false && (
                <div className="mb-10 mb-6">
                    <h2 className="text-xl font-bold mb-4">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert, idx) => (
                            <div key={idx}>
                                <h3 className="font-semibold text-sm text-gray-800">{cert.name} <span className="font-normal text-gray-600">- {cert.issuer}</span></h3>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {awards && awards.length > 0 && !false && (
                <div className="mb-10 mb-6">
                    <h2 className="text-xl font-bold mb-4">Awards</h2>
                    <div className="space-y-2">
                        {awards.map((award, idx) => (
                            <div key={idx}>
                                <h3 className="font-semibold text-sm text-gray-800">{award.title} <span className="font-normal text-gray-600">- {award.issuer}</span></h3>
                                {award.description && <p className="text-xs text-gray-600">{award.description}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {interests && interests.length > 0 && !false && (
                <div className="mb-10 mb-6">
                    <h2 className="text-xl font-bold mb-4">Interests</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {interests.map(i => i.name).join(', ')}
                    </p>
                </div>
            )}
            {/* END INJECTED SECTIONS */}
</div>
    );
};
