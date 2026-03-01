import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Linkedin, Github, Twitter, Instagram, Trophy, Award, Heart, Users } from 'lucide-react';

export const CorporateTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, languages, certifications, awards, interests, volunteer } = data;

    return (
        <div className="bg-white text-gray-800 min-h-[1123px] font-sans">
            {/* Header */}
            <header className="bg-[#1e3a5f] text-white p-8">
                <div className="flex gap-6 items-start">
                    {personalInfo.photoUrl && (
                        <img
                            src={personalInfo.photoUrl}
                            alt={personalInfo.fullName}
                            className="w-20 h-20 object-cover rounded-full border-2 border-white"
                        />
                    )}
                    <div className="flex-1">
                        <h1 className="text-4xl font-bold tracking-tight leading-none mb-2">
                            {personalInfo.fullName}
                        </h1>
                        {personalInfo.jobTitle && (
                            <p className="text-lg font-medium text-gray-200 mb-4">
                                {personalInfo.jobTitle}
                            </p>
                        )}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                            {personalInfo.email && (
                                <div className="flex items-center gap-2">
                                    <Mail size={14} />
                                    <span>{personalInfo.email}</span>
                                </div>
                            )}
                            {personalInfo.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone size={14} />
                                    <span>{personalInfo.phone}</span>
                                </div>
                            )}
                            {personalInfo.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} />
                                    <span>{personalInfo.location}</span>
                                </div>
                            )}
                            {personalInfo.website && (
                                <div className="flex items-center gap-2">
                                    <Globe size={14} />
                                    <span>{personalInfo.website}</span>
                                </div>
                            )}
                            {personalInfo.linkedin && (
                                <div className="flex items-center gap-2">
                                    <Linkedin size={14} />
                                    <span>{personalInfo.linkedin}</span>
                                </div>
                            )}
                            {personalInfo.socialLinks?.github && (
                                <div className="flex items-center gap-2">
                                    <Github size={14} />
                                    <span>{personalInfo.socialLinks.github}</span>
                                </div>
                            )}
                            {personalInfo.socialLinks?.twitter && (
                                <div className="flex items-center gap-2">
                                    <Twitter size={14} />
                                    <span>{personalInfo.socialLinks.twitter}</span>
                                </div>
                            )}
                            {personalInfo.socialLinks?.instagram && (
                                <div className="flex items-center gap-2">
                                    <Instagram size={14} />
                                    <span>{personalInfo.socialLinks.instagram}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <div className="p-8">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="mb-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Professional Summary
                        </h2>
                        <p className="text-sm leading-relaxed text-gray-600">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {experiences.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Work Experience
                        </h2>
                        <div className="space-y-6">
                            {experiences.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-base font-semibold text-gray-900">{exp.position}</h3>
                                            <p className="text-sm text-[#1e3a5f]">{exp.company}{exp.location && ` | ${exp.location}`}</p>
                                        </div>
                                        <span className="text-xs text-gray-500">
                                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <p className="text-sm leading-relaxed text-gray-600 whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {/* Education */}
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Education
                        </h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <h3 className="text-sm font-semibold text-gray-900">{edu.degree}</h3>
                                    {edu.fieldOfStudy && <p className="text-xs text-gray-600">{edu.fieldOfStudy}</p>}
                                    <p className="text-sm text-[#1e3a5f]">{edu.school}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                                    </p>
                                    {edu.gpa && <p className="text-xs text-gray-600 mt-1">GPA: {edu.gpa}</p>}
                                    {edu.description && <p className="text-xs text-gray-600 mt-1">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Core Skills
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <div
                                    key={skill.id}
                                    className="px-3 py-1 bg-gray-100 text-xs text-gray-700 rounded"
                                >
                                    {skill.name}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Languages */}
                {languages && languages.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Languages
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            {languages.map((lang) => (
                                <div key={lang.id} className="flex items-center gap-2">
                                    <span className="text-sm font-medium">{lang.name}</span>
                                    <span className="text-xs text-gray-500">({lang.proficiency})</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications */}
                {certifications && certifications.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Certifications
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {certifications.map((cert) => (
                                <div key={cert.id} className="p-3 bg-gray-50 rounded">
                                    <h3 className="text-sm font-semibold">{cert.name}</h3>
                                    <p className="text-xs text-[#1e3a5f]">{cert.issuer}</p>
                                    <p className="text-xs text-gray-500">{cert.date}</p>
                                    {cert.link && (
                                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-xs text-[#1e3a5f] underline">
                                            View Certificate
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Awards */}
                {awards && awards.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Awards & Achievements
                        </h2>
                        <div className="space-y-3">
                            {awards.map((award) => (
                                <div key={award.id} className="flex items-start gap-3">
                                    <Trophy size={16} className="text-[#1e3a5f] mt-0.5" />
                                    <div>
                                        <h3 className="text-sm font-semibold">{award.title}</h3>
                                        <p className="text-xs text-gray-500">{award.issuer} | {award.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Interests */}
                {interests && interests.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Interests
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {interests.map((interest) => (
                                <div
                                    key={interest.id}
                                    className="px-3 py-1 bg-gray-100 text-xs text-gray-700 rounded"
                                >
                                    {interest.name}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Volunteer */}
                {volunteer && volunteer.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Volunteer Experience
                        </h2>
                        <div className="space-y-4">
                            {volunteer.map((vol) => (
                                <div key={vol.id}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-sm font-semibold">{vol.role}</h3>
                                            <p className="text-sm text-[#1e3a5f]">{vol.organization}</p>
                                        </div>
                                        <span className="text-xs text-gray-500">
                                            {vol.startDate} — {vol.current ? 'Present' : vol.endDate}
                                        </span>
                                    </div>
                                    {vol.description && (
                                        <p className="text-xs text-gray-600 mt-1">{vol.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            Key Projects
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj) => (
                                <div key={proj.id} className="p-3 bg-gray-50 rounded">
                                    <div className="flex justify-between items-center mb-1">
                                        <h3 className="text-sm font-semibold">{proj.name}</h3>
                                        {proj.link && (
                                            <a href={proj.link} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Custom Sections */}
                {(customSections || []).map((section) => (
                    <section key={section.id} className="mt-8">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e3a5f] border-b-2 border-[#1e3a5f] pb-2 mb-4">
                            {section.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-gray-600 whitespace-pre-wrap">{section.content}</p>
                    </section>
                ))}
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-8 mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    
                    
                    {personalInfo?.dateOfBirth && <span><strong>DOB:</strong> {personalInfo.dateOfBirth}</span>}
                    {personalInfo?.nationality && <span><strong>Nationality:</strong> {personalInfo.nationality}</span>}
                    {personalInfo?.visaStatus && <span><strong>Visa:</strong> {personalInfo.visaStatus}</span>}
                    {personalInfo?.expectedSalary && <span><strong>Expected Salary:</strong> {personalInfo.expectedSalary}</span>}
                </div>
            </div>
        
            {/* INJECTED SECTIONS */}
            {projects && projects.length > 0 && !true && (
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

            {volunteer && volunteer.length > 0 && !true && (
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

            {interests && interests.length > 0 && !true && (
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
