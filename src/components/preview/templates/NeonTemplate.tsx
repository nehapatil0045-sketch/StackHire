import React from 'react';
import { ResumeData } from '../../../types/resume';

interface NeonTemplateProps {
    data: ResumeData;
}

export const NeonTemplate: React.FC<NeonTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-[#0a0a0f] p-8 font-mono">
            {/* Neon glow effects */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ff00ff] via-[#00ffff] to-[#ff00ff]" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffff] via-[#ff00ff] to-[#00ffff]" />

            {/* Header */}
            <div className="relative mb-8 p-6 border-2 border-[#00ffff] shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                <h1 className="text-4xl font-bold text-[#00ffff] tracking-wider mb-2" style={{ textShadow: '0 0 10px #00ffff' }}>
                    {personal.fullName || 'YOUR NAME'}
                </h1>
                <p className="text-lg text-[#ff00ff] tracking-[0.3em] uppercase mb-4" style={{ textShadow: '0 0 10px #ff00ff' }}>
                    {personal.title || 'PROFESSIONAL TITLE'}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-[#00ffff]">
                    {personal.email && <span>EMAIL: {personal.email}</span>}
                    {personal.phone && <span>| PHONE: {personal.phone}</span>}
                    {personal.location && <span>| LOCATION: {personal.location}</span>}
                    {personal.website && <span>| WEB: {personal.website}</span>}
                </div>
            </div>

            {/* Summary */}
            {summary && (
                <div className="mb-6 p-4 border-l-4 border-[#ff00ff] bg-[#ff00ff]/5">
                    <h2 className="text-sm font-bold text-[#ff00ff] tracking-wider uppercase mb-2" style={{ textShadow: '0 0 8px #ff00ff' }}>
                        SUMMARY
                    </h2>
                    <p className="text-sm text-[#cccccc] leading-relaxed">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        EXPERIENCE
                    </h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-4 p-3 border border-[#333] hover:border-[#00ffff] transition-colors">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-bold text-white">{exp.company}</h3>
                                <span className="text-xs text-[#00ffff]">[{exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}]</span>
                            </div>
                            <p className="text-xs text-[#ff00ff] mb-1">{exp.position}</p>
                            <p className="text-xs text-[#888] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        EDUCATION
                    </h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-3 p-3 border border-[#333]">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-bold text-white">{edu.institution}</h3>
                                <span className="text-xs text-[#00ffff]">[{edu.startDate} — {edu.current ? 'PRESENT' : edu.endDate}]</span>
                            </div>
                            <p className="text-xs text-[#ff00ff]">{edu.degree} {edu.fieldOfStudy && `// ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        SKILLS
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-3 py-1 border border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff]/20 cursor-pointer">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        LANGUAGES
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs text-[#888]">
                                <span className="text-[#00ffff]">{lang.name}</span>
                                <span className="text-[#666]">: {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        CERTIFICATIONS
                    </h2>
                    {certifications.map((cert, idx) => (
                        <div key={idx} className="mb-2 text-xs">
                            <span className="text-[#ff00ff]">*</span>
                            <span className="text-white ml-2">{cert.name}</span>
                            <span className="text-[#666]"> @ {cert.issuer}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold text-[#00ffff] tracking-wider uppercase mb-3" style={{ textShadow: '0 0 8px #00ffff' }}>
                        AWARDS
                    </h2>
                    {awards.map((award, idx) => (
                        <div key={idx} className="mb-2 text-xs">
                            <span className="text-[#ff00ff]">★</span>
                            <span className="text-white ml-2">{award.title}</span>
                            <span className="text-[#666]"> @ {award.issuer}</span>
                        </div>
                    ))}
                </div>
            )}
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-6 border-l-4 border-[#ff00ff]">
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
                <div className="mb-6 border-l-4 border-[#ff00ff]">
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
                        <div key={idx} className="mb-6 border-l-4 border-[#ff00ff]">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-6 border-l-4 border-[#ff00ff]">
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
                <div className="mb-6 border-l-4 border-[#ff00ff]">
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
                <div className="mb-6 border-l-4 border-[#ff00ff]">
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
                <div className="mb-6 border-l-4 border-[#ff00ff]">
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
