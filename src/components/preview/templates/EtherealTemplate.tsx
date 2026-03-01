import React from 'react';
import { ResumeData } from '../../../types/resume';

interface EtherealTemplateProps {
    data: ResumeData;
}

export const EtherealTemplate: React.FC<EtherealTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-gradient-to-br from-[#fdfbf7] via-[#faf3ef] to-[#f5ebe0] p-10 font-serif">
            {/* Soft decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#ffd6e0] to-transparent opacity-50 rounded-full" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#d4f1f4] to-transparent opacity-50 rounded-full" />

            {/* Header */}
            <header className="relative text-center mb-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#ffd6e0] to-[#c7ecee] flex items-center justify-center">
                    <span className="text-2xl text-white font-light">
                        {personal.fullName ? personal.fullName.charAt(0).toUpperCase() : 'N'}
                    </span>
                </div>
                <h1 className="text-3xl font-light text-[#4a4a4a] tracking-wide mb-2">
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-sm text-[#8a8a8a] font-light italic">{personal.title || 'Professional Title'}</p>

                <div className="flex justify-center gap-6 mt-6 text-xs text-[#aaa]">
                    {personal.email && <span className="hover:text-[#d4a5a5] transition-colors">{personal.email}</span>}
                    {personal.phone && <span className="hover:text-[#d4a5a5] transition-colors">{personal.phone}</span>}
                    {personal.location && <span className="hover:text-[#d4a5a5] transition-colors">{personal.location}</span>}
                    {personal.website && <span className="hover:text-[#d4a5a5] transition-colors">{personal.website}</span>}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <div className="mb-10 max-w-xl mx-auto text-center">
                    <p className="text-sm text-[#666] leading-loose italic">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-10 max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-6">Experience</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-6 relative">
                            <div className="absolute -left-3 top-2 w-2 h-2 rounded-full bg-[#ffd6e0]" />
                            <h3 className="text-sm font-medium text-[#5a5a5a] mb-1">{exp.company}</h3>
                            <p className="text-xs text-[#999] mb-1">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</p>
                            <p className="text-xs text-[#d4a5a5] font-medium mb-1">{exp.position}</p>
                            <p className="text-xs text-[#888] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-10 max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-6">Education</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-4 relative">
                            <div className="absolute -left-3 top-2 w-2 h-2 rounded-full bg-[#d4f1f4]" />
                            <h3 className="text-sm font-medium text-[#5a5a5a] mb-1">{edu.institution}</h3>
                            <p className="text-xs text-[#999] mb-1">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</p>
                            <p className="text-xs text-[#888]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-10 max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-6">Skills</h2>
                    <div className="flex flex-wrap justify-center gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-3 py-1.5 bg-[#faf3ef] text-[#888] rounded-full border border-[#e8ddd5]">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-10 max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-4">Languages</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs text-[#888]">
                                <span className="text-[#5a5a5a]">{lang.name}</span>
                                <span className="text-[#bbb]"> — {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-10 max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-4">Certifications</h2>
                    <div className="space-y-2 text-center">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-xs text-[#888]">
                                <span className="text-[#5a5a5a]">{cert.name}</span>
                                <span className="text-[#bbb]"> — {cert.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div className="max-w-xl mx-auto">
                    <h2 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9b1bd] text-center mb-4">Awards</h2>
                    <div className="space-y-2 text-center">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-xs text-[#888]">
                                <span className="text-[#5a5a5a]">{award.title}</span>
                                <span className="text-[#bbb]"> — {award.issuer}</span>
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
