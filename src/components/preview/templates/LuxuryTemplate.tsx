import React from 'react';
import { ResumeData } from '../../../types/resume';

interface LuxuryTemplateProps {
    data: ResumeData;
}

export const LuxuryTemplate: React.FC<LuxuryTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] p-8 font-serif">
            {/* Gold accent line */}
            <div className="h-1 bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] mb-8" />

            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white tracking-[0.15em] uppercase mb-2">
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-sm text-[#d4af37] tracking-[0.3em] uppercase mb-4">{personal.title || 'Professional Title'}</p>

                <div className="flex justify-center gap-6 text-xs text-[#888] uppercase tracking-wider">
                    {personal.email && <span>{personal.email}</span>}
                    {personal.phone && <span>{personal.phone}</span>}
                    {personal.location && <span>{personal.location}</span>}
                </div>
                {personal.website && (
                    <div className="text-xs text-[#d4af37] mt-2 uppercase tracking-wider">{personal.website}</div>
                )}
            </div>

            {/* Gold divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-8" />

            {/* Summary */}
            {summary && (
                <div className="mb-8 text-center">
                    <p className="text-sm text-[#aaa] italic leading-relaxed max-w-2xl mx-auto">"{summary}"</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-6">Experience</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-6 pl-4 border-l-2 border-[#d4af37]/30">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-semibold text-white">{exp.company}</h3>
                                <span className="text-xs text-[#d4af37]">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs text-[#888] uppercase tracking-wider mb-1">{exp.position}</p>
                            <p className="text-xs text-[#666] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-6">Education</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-4 pl-4 border-l-2 border-[#d4af37]/30">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-semibold text-white">{edu.institution}</h3>
                                <span className="text-xs text-[#d4af37]">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                            <p className="text-xs text-[#888]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-6">Expertise</h2>
                    <div className="flex flex-wrap justify-center gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-4 py-2 border border-[#d4af37]/50 text-[#d4af37] uppercase tracking-wider">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-4">Languages</h2>
                    <div className="flex justify-center gap-8">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs text-[#aaa]">
                                <span className="text-white font-semibold">{lang.name}</span>
                                <span className="text-[#666]"> — {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-4">Certifications</h2>
                    <div className="space-y-2 text-center">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-xs text-[#aaa]">
                                <span className="text-white">{cert.name}</span>
                                <span className="text-[#666]"> — {cert.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div>
                    <h2 className="text-xs font-bold text-[#d4af37] tracking-[0.2em] uppercase text-center mb-4">Recognition</h2>
                    <div className="space-y-2 text-center">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-xs text-[#aaa]">
                                <span className="text-white">{award.title}</span>
                                <span className="text-[#666]"> — {award.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Gold accent line */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mt-8" />
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                        <div key={idx} className="mb-8 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
