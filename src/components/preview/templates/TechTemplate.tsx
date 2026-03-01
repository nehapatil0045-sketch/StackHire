import React from 'react';
import { ResumeData } from '../../../types/resume';

interface TechTemplateProps {
    data: ResumeData;
}

export const TechTemplate: React.FC<TechTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-[#0f172a] p-8 font-mono">
            {/* Circuit pattern overlay */}
            <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            {/* Header */}
            <header className="relative mb-8 p-6 bg-gradient-to-r from-[#1e293b] to-[#334155] border border-[#475569]">
                <div className="absolute top-0 right-0 p-2">
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-[#38bdf8] tracking-wider mb-1">
                    {personal.fullName || 'YOUR NAME'}
                </h1>
                <p className="text-sm text-[#94a3b8] tracking-widest mb-4">{personal.title || 'PROFESSIONAL TITLE'}</p>

                <div className="flex flex-wrap gap-4 text-xs">
                    {personal.email && (
                        <span className="flex items-center gap-2 text-[#cbd5e1]">
                            <span className="text-[#38bdf8]">📧</span> {personal.email}
                        </span>
                    )}
                    {personal.phone && (
                        <span className="flex items-center gap-2 text-[#cbd5e1]">
                            <span className="text-[#38bdf8]">📱</span> {personal.phone}
                        </span>
                    )}
                    {personal.location && (
                        <span className="flex items-center gap-2 text-[#cbd5e1]">
                            <span className="text-[#38bdf8]">📍</span> {personal.location}
                        </span>
                    )}
                    {personal.website && (
                        <span className="flex items-center gap-2 text-[#cbd5e1]">
                            <span className="text-[#38bdf8]">🌐</span> {personal.website}
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <div className="mb-6 p-4 bg-[#1e293b] border-l-4 border-[#38bdf8]">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-2">// ABOUT</h2>
                    <p className="text-sm text-[#cbd5e1] leading-relaxed">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// EXPERIENCE</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-3 p-3 bg-[#1e293b] border border-[#334155] hover:border-[#38bdf8] transition-colors">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-bold text-white">{exp.company}</h3>
                                <span className="text-xs text-[#64748b]">{exp.startDate} → {exp.current ? 'PRESENT' : exp.endDate}</span>
                            </div>
                            <p className="text-xs text-[#38bdf8] mb-1">{exp.position}</p>
                            <p className="text-xs text-[#94a3b8] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// EDUCATION</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-3 p-3 bg-[#1e293b] border border-[#334155]">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-bold text-white">{edu.institution}</h3>
                                <span className="text-xs text-[#64748b]">{edu.startDate} → {edu.current ? 'PRESENT' : edu.endDate}</span>
                            </div>
                            <p className="text-xs text-[#94a3b8]">{edu.degree} {edu.fieldOfStudy && `| ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// TECHNICAL SKILLS</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-3 py-1.5 bg-[#1e293b] border border-[#334155] text-[#cbd5e1] hover:bg-[#334155] cursor-pointer">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// LANGUAGES</h2>
                    <div className="flex flex-wrap gap-4">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs text-[#cbd5e1]">
                                <span className="text-[#38bdf8]">{lang.name}</span>
                                <span className="text-[#64748b]">: {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// CERTIFICATIONS</h2>
                    {certifications.map((cert, idx) => (
                        <div key={idx} className="mb-2 text-xs">
                            <span className="text-[#38bdf8]">▸</span>
                            <span className="text-white ml-2">{cert.name}</span>
                            <span className="text-[#64748b]"> @ {cert.issuer}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div>
                    <h2 className="text-xs font-bold text-[#38bdf8] tracking-wider mb-3">// AWARDS</h2>
                    {awards.map((award, idx) => (
                        <div key={idx} className="mb-2 text-xs">
                            <span className="text-[#38bdf8]">★</span>
                            <span className="text-white ml-2">{award.title}</span>
                            <span className="text-[#64748b]"> @ {award.issuer}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Terminal prompt at bottom */}
            <div className="mt-8 pt-4 border-t border-[#334155]">
                <span className="text-[#22c55e]">$</span>
                <span className="text-[#cbd5e1] ml-2">cat resume.json | grep "ready to hire"</span>
                <span className="text-[#64748b] ml-2"># true</span>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-6 border-l-4 border-[#38bdf8]">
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
                <div className="mb-6 border-l-4 border-[#38bdf8]">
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
                        <div key={idx} className="mb-6 border-l-4 border-[#38bdf8]">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-6 border-l-4 border-[#38bdf8]">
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
                <div className="mb-6 border-l-4 border-[#38bdf8]">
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
                <div className="mb-6 border-l-4 border-[#38bdf8]">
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
                <div className="mb-6 border-l-4 border-[#38bdf8]">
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
