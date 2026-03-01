import React from 'react';
import { ResumeData } from '../../../types/resume';

interface ElegantTemplateProps {
    data: ResumeData;
}

export const ElegantTemplate: React.FC<ElegantTemplateProps> = ({ data }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, awards, interests, volunteer, customSections } = data;

    return (
        <div className="min-h-[297mm] bg-gradient-to-br from-[#faf8f5] to-[#f0ebe3] p-8 font-serif">
            {/* Header */}
            <div className="text-center border-b-2 border-[#2d2d2d] pb-6 mb-6">
                {personalInfo.photoUrl && (
                    <img
                        src={personalInfo.photoUrl}
                        alt={personalInfo.fullName}
                        className="w-20 h-20 object-cover rounded-full mx-auto mb-4"
                    />
                )}
                <h1 className="text-4xl font-light tracking-[0.2em] uppercase text-[#1a1a1a] mb-2">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <p className="text-sm tracking-widest text-[#666] uppercase mb-4">{personalInfo.jobTitle || 'Professional Title'}</p>

                <div className="flex justify-center gap-6 text-xs text-[#555]">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                    {personalInfo.location && <span>• {personalInfo.location}</span>}
                    {personalInfo.website && <span>• {personalInfo.website}</span>}
                    {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
                    {personalInfo.socialLinks?.github && <span>• {personalInfo.socialLinks.github}</span>}
                </div>
            </div>

            {/* Summary */}
            {personalInfo.summary && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Professional Summary
                    </h2>
                    <p className="text-sm text-[#444] leading-relaxed">{personalInfo.summary}</p>
                </div>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Experience
                    </h2>
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="mb-4">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-semibold text-[#1a1a1a]">{exp.company}</h3>
                                <span className="text-xs text-[#777]">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs font-medium text-[#555] mb-1">{exp.position}</p>
                            <p className="text-xs text-[#555] leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Education */}
            {education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Education
                    </h2>
                    {education.map((edu, idx) => (
                        <div key={idx} className="mb-3">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-sm font-semibold text-[#1a1a1a]">{edu.school}</h3>
                                <span className="text-xs text-[#777]">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                            <p className="text-xs text-[#555]">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                            {edu.gpa && <p className="text-xs text-[#777]">GPA: {edu.gpa}</p>}
                            {edu.description && <p className="text-xs text-[#555] mt-1">{edu.description}</p>}
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, idx) => (
                            <span key={idx} className="text-xs px-3 py-1 bg-[#2d2d2d] text-white">
                                {typeof skill === "string" ? skill : skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Languages
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        {languages.map((lang, idx) => (
                            <span key={idx} className="text-xs text-[#555]">
                                <span className="font-semibold">{lang.name}</span>
                                <span className="text-[#777]"> - {lang.proficiency}</span>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Certifications
                    </h2>
                    {certifications.map((cert, idx) => (
                        <div key={idx} className="mb-2">
                            <span className="text-xs font-semibold text-[#1a1a1a]">{cert.name}</span>
                            <span className="text-xs text-[#777]"> - {cert.issuer}</span>
                            {cert.date && <span className="text-xs text-[#999]"> ({cert.date})</span>}
                        </div>
                    ))}
                </div>
            )}

            {/* Awards */}
            {awards && awards.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Awards
                    </h2>
                    {awards.map((award, idx) => (
                        <div key={idx} className="mb-2">
                            <span className="text-xs font-semibold text-[#1a1a1a]">{award.title}</span>
                            <span className="text-xs text-[#777]"> - {award.issuer}</span>
                            {award.date && <span className="text-xs text-[#999]"> ({award.date})</span>}
                        </div>
                    ))}
                </div>
            )}

            {/* Projects */}
            {projects && projects.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Projects
                    </h2>
                    {projects.map((proj, idx) => (
                        <div key={idx} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="text-xs font-semibold text-[#1a1a1a]">{proj.name}</h3>
                                {proj.link && <a href={proj.link} className="text-xs text-[#666] underline">View</a>}
                            </div>
                            <p className="text-xs text-[#555] leading-relaxed">{proj.description}</p>
                            {proj.technologies && proj.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {proj.technologies.map((tech, i) => (
                                        <span key={i} className="text-[10px] px-2 py-0.5 bg-[#eee]">{tech}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Interests */}
            {interests && interests.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Interests
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {interests.map((interest, idx) => (
                            <span key={idx} className="text-xs px-3 py-1 bg-[#2d2d2d] text-white">
                                {interest.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Volunteer */}
            {volunteer && volunteer.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-xs font-bold tracking-[0.15em] uppercase text-[#2d2d2d] border-b border-[#ddd] pb-1 mb-3">
                        Volunteer Experience
                    </h2>
                    {volunteer.map((vol, idx) => (
                        <div key={idx} className="mb-3">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="text-xs font-semibold text-[#1a1a1a]">{vol.role}</h3>
                                <span className="text-xs text-[#777]">{vol.startDate} — {vol.current ? 'Present' : vol.endDate}</span>
                            </div>
                            <p className="text-xs text-[#555]">{vol.organization}</p>
                            {vol.description && <p className="text-xs text-[#555] mt-1">{vol.description}</p>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
