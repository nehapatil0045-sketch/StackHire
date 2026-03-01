import React from 'react';
import { ResumeData } from '../../../types/resume';

interface BoldTemplateProps {
    data: ResumeData;
}

export const BoldTemplate: React.FC<BoldTemplateProps> = ({ data }) => {
    const personal = data?.personalInfo || {};
    const experience = data?.experiences || [];
    const education = data?.education || [];
    const skills = data?.skills || [];
    const languages = data?.languages || [];
    const certifications = data?.certifications || [];
    const awards = data?.awards || [];
    const summary = data?.summary || '';

    return (
        <div className="min-h-[297mm] bg-[#FFFAFA] p-8 font-sans">
            {/* Header */}
            <header className="mb-8 bg-black p-8 text-white">
                <h1 className="text-5xl font-black tracking-tighter uppercase mb-2">
                    {personal.fullName || 'Your Name'}
                </h1>
                <p className="text-xl font-bold tracking-widest uppercase">{personal.title || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-6 mt-6 text-sm font-bold uppercase">
                    {personal.email && <span>{personal.email}</span>}
                    {personal.phone && <span>{personal.phone}</span>}
                    {personal.location && <span>{personal.location}</span>}
                    {personal.website && <span>{personal.website}</span>}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Summary</h2>
                    <p className="text-base font-bold text-gray-700 leading-relaxed">{summary}</p>
                </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Experience</h2>
                    {experience.map((exp, idx) => (
                        <div key={idx} className="mb-4 bg-yellow-300 p-4 border-l-8 border-black">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-lg font-black uppercase">{exp.company}</h3>
                                <span className="text-xs font-bold bg-black text-white px-2 py-1">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-sm font-bold uppercase mb-1">{exp.position}</p>
                            <p className="text-xs font-medium leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Education</h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-4 bg-gray-200 p-4 border-l-8 border-black">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-lg font-black uppercase">{edu.institution}</h3>
                                <span className="text-xs font-bold bg-black text-white px-2 py-1">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                            <p className="text-sm font-bold uppercase">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Skills</h2>
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-sm font-black px-4 py-2 bg-black text-white uppercase">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Languages</h2>
                    <div className="flex flex-wrap gap-4">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-base font-bold uppercase">
                                {lang.name}: <span className="underline">{lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert, idx) => (
                            <p key={idx} className="text-base font-bold">
                                ★ {cert.name} — {cert.issuer}
                            </p>
                        ))}
                    </div>
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div>
                    <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Awards</h2>
                    <div className="space-y-2">
                        {awards.map((award, idx) => (
                            <p key={idx} className="text-base font-bold">
                                ★ {award.title} — {award.issuer}
                            </p>
                        ))}
                    </div>
                </div>
            )}
        
            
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
