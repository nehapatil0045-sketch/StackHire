import React from 'react';
import { ResumeData } from '../../../types/resume';

interface VogueTemplateProps {
    data: ResumeData;
}

export const VogueTemplate: React.FC<VogueTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-[#fafafa] p-10 font-serif">
            {/* Magazine header */}
            <header className="text-center mb-12 pt-8">
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#999] mb-2">Resume</p>
                <h1 className="text-6xl font-normal tracking-tight text-[#1a1a1a] mb-4" style={{ fontFamily: 'Didot, Bodoni MT, serif' }}>
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-sm tracking-[0.3em] uppercase text-[#666]">{personal.title || 'Professional Title'}</p>

                <div className="flex justify-center gap-8 mt-8 text-xs tracking-widest text-[#999] uppercase">
                    {personal.email && <span>{personal.email}</span>}
                    {personal.phone && <span>{personal.phone}</span>}
                    {personal.location && <span>{personal.location}</span>}
                </div>
                {personal.website && (
                    <div className="text-xs tracking-widest text-[#999] uppercase mt-1">{personal.website}</div>
                )}
            </header>

            {/* Divider */}
            <div className="w-24 h-px bg-[#1a1a1a] mx-auto mb-12" />

            {/* Summary */}
            {summary && (
                <div className="mb-12 max-w-xl mx-auto text-center">
                    <p className="text-base text-[#444] leading-loose italic">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-12 max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-8">Experience</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-8 text-center">
                            <h3 className="text-lg font-normal text-[#1a1a1a] mb-1">{exp.company}</h3>
                            <p className="text-xs tracking-widest uppercase text-[#999] mb-2">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-sm font-bold text-[#444] uppercase mb-2">{exp.position}</p>
                            <p className="text-xs text-[#666] leading-relaxed max-w-md mx-auto">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-12 max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-8">Education</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-6 text-center">
                            <h3 className="text-lg font-normal text-[#1a1a1a] mb-1">{edu.institution}</h3>
                            <p className="text-xs tracking-widest uppercase text-[#999] mb-1">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</p>
                            <p className="text-sm text-[#444]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-12 max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-6">Expertise</h2>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs tracking-wider text-[#666] uppercase">
                                {typeof skill === "string" ? skill : skill.name}
                                {idx < skills.length - 1 && <span className="text-[#ccc] ml-6">/</span>}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-12 max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-4">Languages</h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs tracking-wider text-[#666] uppercase">
                                {lang.name} — {lang.proficiency}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-12 max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-4">Certifications</h2>
                    <div className="space-y-2 text-center">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-xs text-[#666]">
                                {cert.name} <span className="text-[#999]">— {cert.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div className="max-w-xl mx-auto">
                    <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-[#1a1a1a] text-center mb-4">Recognition</h2>
                    <div className="space-y-2 text-center">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-xs text-[#666]">
                                {award.title} <span className="text-[#999]">— {award.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="mt-16 pt-6 border-t border-[#eee] text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#ccc]">Page 1</p>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-12 mb-6">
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
                <div className="mb-12 mb-6">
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
                        <div key={idx} className="mb-12 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-12 mb-6">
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
                <div className="mb-12 mb-6">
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
                <div className="mb-12 mb-6">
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
                <div className="mb-12 mb-6">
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
