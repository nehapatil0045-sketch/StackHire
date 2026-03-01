import React from 'react';
import { ResumeData } from '../../../types/resume';

interface VibrantTemplateProps {
    data: ResumeData;
}

export const VibrantTemplate: React.FC<VibrantTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    const colors = ['bg-[#FF6B6B]', 'bg-[#4ECDC4]', 'bg-[#45B7D1]', 'bg-[#96CEB4]', 'bg-[#FFEAA7]', 'bg-[#DDA0DD]', 'bg-[#98D8C8]', 'bg-[#F7DC6F]'];

    return (
        <div className="min-h-[297mm] bg-white p-8 font-sans">
            {/* Colorful geometric header */}
            <div className="relative mb-8 p-8 bg-gradient-to-br from-[#FF6B6B] via-[#FF8E53] to-[#FF8E53] overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12" />

                <h1 className="text-4xl font-bold text-white tracking-tight mb-2 relative z-10">
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-lg text-white/90 font-medium relative z-10">{personal.title || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-4 mt-6 relative z-10">
                    {personal.email && <span className="text-xs text-white bg-white/20 px-3 py-1">{personal.email}</span>}
                    {personal.phone && <span className="text-xs text-white bg-white/20 px-3 py-1">{personal.phone}</span>}
                    {personal.location && <span className="text-xs text-white bg-white/20 px-3 py-1">{personal.location}</span>}
                    {personal.website && <span className="text-xs text-white bg-white/20 px-3 py-1">{personal.website}</span>}
                </div>
            </div>

            {/* Summary */}
            {summary && (
                <div className="mb-8">
                    <div className="w-12 h-2 bg-[#FF6B6B] mb-4" />
                    <p className="text-base text-[#333] leading-relaxed">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#4ECDC4] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">EXP</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Experience</h2>
                    </div>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-4 ml-11">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-bold text-[#1a1a1a]">{exp.company}</h3>
                                <span className="text-xs bg-[#FF6B6B] text-white px-2 py-0.5">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-sm font-medium text-[#4ECDC4] mb-1">{exp.position}</p>
                            <p className="text-xs text-[#666] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#45B7D1] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">EDU</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Education</h2>
                    </div>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-3 ml-11">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-base font-bold text-[#1a1a1a]">{edu.institution}</h3>
                                <span className="text-xs bg-[#45B7D1] text-white px-2 py-0.5">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                            <p className="text-sm text-[#555]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#96CEB4] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">SKL</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Skills</h2>
                    </div>
                    <div className="flex flex-wrap gap-2 ml-11">
                        {skills.map((skill, idx) => (
                            <span key={idx} className={`text-xs px-3 py-1.5 text-white font-medium ${colors[idx % colors.length]}`}>
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#DDA0DD] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">LNG</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Languages</h2>
                    </div>
                    <div className="flex flex-wrap gap-4 ml-11">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-sm">
                                <span className="font-bold text-[#1a1a1a]">{lang.name}</span>
                                <span className="text-[#888]"> - {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#F7DC6F] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">CER</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Certifications</h2>
                    </div>
                    <div className="ml-11 space-y-2">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-sm">
                                <span className="font-bold text-[#1a1a1a]">{cert.name}</span>
                                <span className="text-[#888]"> - {cert.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-[#FFEAA7] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">AWR</span>
                        </div>
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Awards</h2>
                    </div>
                    <div className="ml-11 space-y-2">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-sm">
                                <span className="font-bold text-[#1a1a1a]">{award.title}</span>
                                <span className="text-[#888]"> - {award.issuer}</span>
                            </p>
                        ))}
                    </div>
                </div>
            )}
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-6">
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
                <div className="mb-6">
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
                        <div key={idx} className="mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-6">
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
                <div className="mb-6">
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
                <div className="mb-6">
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
                <div className="mb-6">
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
