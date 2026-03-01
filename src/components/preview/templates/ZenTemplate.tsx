import React from 'react';
import { ResumeData } from '../../../types/resume';

interface ZenTemplateProps {
    data: ResumeData;
}

export const ZenTemplate: React.FC<ZenTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-gradient-to-br from-[#f5f7fa] via-[#e8efe5] to-[#f0f4f0] p-10 font-sans">
            {/* Decorative circle */}
            <div className="absolute top-20 right-20 w-40 h-40 rounded-full bg-gradient-to-br from-[#a8e6cf] to-[#88d8b0] opacity-30" />
            <div className="absolute bottom-40 left-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#dcedc1] to-[#c5e1a5] opacity-40" />

            {/* Header */}
            <header className="relative mb-12 text-center">
                <h1 className="text-4xl font-light text-[#2d3436] tracking-wide mb-3">
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-base text-[#636e72] font-light">{personal.title || 'Professional Title'}</p>

                <div className="flex justify-center gap-8 mt-6 text-sm text-[#95a5a6]">
                    {personal.email && <span>{personal.email}</span>}
                    {personal.phone && <span>{personal.phone}</span>}
                    {personal.location && <span>{personal.location}</span>}
                    {personal.website && <span>{personal.website}</span>}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <div className="mb-10 max-w-2xl mx-auto text-center">
                    <p className="text-base text-[#636e72] leading-loose italic">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-10 max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-6">Experience</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-6 relative pl-6">
                            <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[#a8e6cf]" />
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-medium text-[#2d3436]">{exp.company}</h3>
                                <span className="text-xs text-[#b2bec3]">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-sm text-[#74b9ff] mb-1">{exp.position}</p>
                            <p className="text-xs text-[#95a5a6] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-10 max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-6">Education</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-4 relative pl-6">
                            <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[#dcedc1]" />
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-medium text-[#2d3436]">{edu.institution}</h3>
                                <span className="text-xs text-[#b2bec3]">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                            <p className="text-sm text-[#636e72]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-10 max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-6">Skills</h2>
                    <div className="flex flex-wrap justify-center gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-4 py-2 bg-white/60 text-[#636e72] rounded-full">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-10 max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-4">Languages</h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-sm text-[#636e72]">
                                <span className="font-medium">{lang.name}</span>
                                <span className="text-[#b2bec3]"> — {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-10 max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-4">Certifications</h2>
                    <div className="space-y-2 text-center">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-sm text-[#636e72]">
                                {cert.name} <span className="text-[#b2bec3]">— {cert.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.15em] uppercase text-[#b2bec3] text-center mb-4">Awards</h2>
                    <div className="space-y-2 text-center">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-sm text-[#636e72]">
                                {award.title} <span className="text-[#b2bec3]">— {award.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}
        
            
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
            
            {certifications && certifications.length > 0 && !true && (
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
            
            {awards && awards.length > 0 && !true && (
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
