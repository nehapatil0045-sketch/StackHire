import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Linkedin, Github, Twitter, Instagram, Trophy } from 'lucide-react';

export const MinimalistTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, languages, certifications, awards, interests, volunteer } = data;

    return (
        <div className="bg-white text-black min-h-[1123px] font-sans">
            <div className="max-w-3xl mx-auto p-12">
                <header className="text-center mb-16">
                    {personalInfo.photoUrl && (
                        <img
                            src={personalInfo.photoUrl}
                            alt={personalInfo.fullName}
                            className="w-20 h-20 object-cover rounded-full mx-auto mb-4"
                        />
                    )}
                    <h1 className="text-4xl font-light tracking-[0.3em] uppercase mb-4">
                        {personalInfo.fullName}
                    </h1>
                    {personalInfo.jobTitle && (
                        <p className="text-sm tracking-widest uppercase opacity-60 mb-6">
                            {personalInfo.jobTitle}
                        </p>
                    )}
                    <div className="flex justify-center gap-6 text-xs tracking-wider opacity-50 flex-wrap">
                        {personalInfo.email && <span>{personalInfo.email}</span>}
                        {personalInfo.phone && <><span>•</span><span>{personalInfo.phone}</span></>}
                        {personalInfo.location && <><span>•</span><span>{personalInfo.location}</span></>}
                        {personalInfo.website && <><span>•</span><span>{personalInfo.website}</span></>}
                        {personalInfo.linkedin && <><span>•</span><span>{personalInfo.linkedin}</span></>}
                        {personalInfo.socialLinks?.github && <><span>•</span><span>{personalInfo.socialLinks.github}</span></>}
                    </div>
                </header>

                {personalInfo.summary && (
                    <section className="mb-12">
                        <p className="text-sm leading-relaxed opacity-80 max-w-xl mx-auto text-center">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                <section className="mb-12">
                    <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-8 text-center">Experience</h2>
                    <div className="space-y-8">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="flex gap-6">
                                <div className="w-24 text-xs tracking-wider opacity-40 shrink-0">
                                    {exp.startDate.split('-')[0]} — {exp.current ? 'Now' : exp.endDate?.split('-')[0]}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-medium">{exp.position}</h3>
                                    <p className="text-xs opacity-50 mb-2">{exp.company}</p>
                                    <p className="text-xs leading-relaxed opacity-70">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-12 mb-12">
                    <section>
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6">Education</h2>
                        {education.map((edu) => (
                            <div key={edu.id} className="mb-4">
                                <h3 className="text-sm font-medium">{edu.degree}</h3>
                                <p className="text-xs opacity-50">{edu.school}</p>
                                <p className="text-xs opacity-30 mt-1">{edu.startDate.split('-')[0]} — {edu.endDate?.split('-')[0]}</p>
                            </div>
                        ))}
                    </section>
                    <section>
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span key={skill.id} className="text-xs opacity-60">{skill.name}</span>
                            ))}
                        </div>
                    </section>
                </div>

                {projects.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Projects</h2>
                        {projects.map((proj) => (
                            <div key={proj.id} className="flex justify-between items-center mb-2">
                                <span className="text-sm">{proj.name}</span>
                                {proj.link && (
                                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="opacity-30">
                                        <ExternalLink size={12} />
                                    </a>
                                )}
                            </div>
                        ))}
                    </section>
                )}

                {/* Languages */}
                {languages && languages.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Languages</h2>
                        <div className="flex justify-center gap-4">
                            {languages.map((lang) => (
                                <span key={lang.id} className="text-xs opacity-60">{lang.name} ({lang.proficiency})</span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications */}
                {certifications && certifications.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Certifications</h2>
                        {certifications.map((cert) => (
                            <div key={cert.id} className="mb-2 text-center">
                                <span className="text-sm">{cert.name}</span>
                                <span className="text-xs opacity-30"> - {cert.issuer}</span>
                            </div>
                        ))}
                    </section>
                )}

                {/* Awards */}
                {awards && awards.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Awards</h2>
                        {awards.map((award) => (
                            <div key={award.id} className="mb-2 text-center">
                                <span className="text-sm">{award.title}</span>
                                <span className="text-xs opacity-30"> - {award.issuer}</span>
                            </div>
                        ))}
                    </section>
                )}

                {/* Interests */}
                {interests && interests.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Interests</h2>
                        <div className="flex justify-center gap-2 flex-wrap">
                            {interests.map((interest) => (
                                <span key={interest.id} className="text-xs opacity-60">{interest.name}</span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Volunteer */}
                {volunteer && volunteer.length > 0 && (
                    <section className="mb-12">
                        <h2 className="text-xs tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Volunteer</h2>
                        {volunteer.map((vol) => (
                            <div key={vol.id} className="mb-4 text-center">
                                <h3 className="text-sm font-medium">{vol.role}</h3>
                                <p className="text-xs opacity-50">{vol.organization}</p>
                                <p className="text-xs opacity-30 mt-1">{vol.startDate} — {vol.current ? 'Present' : vol.endDate}</p>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-12 mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    
                    
                    {personalInfo?.dateOfBirth && <span><strong>DOB:</strong> {personalInfo.dateOfBirth}</span>}
                    {personalInfo?.nationality && <span><strong>Nationality:</strong> {personalInfo.nationality}</span>}
                    {personalInfo?.visaStatus && <span><strong>Visa:</strong> {personalInfo.visaStatus}</span>}
                    {personalInfo?.expectedSalary && <span><strong>Expected Salary:</strong> {personalInfo.expectedSalary}</span>}
                </div>
            </div>
        
            {/* INJECTED SECTIONS */}
            {projects && projects.length > 0 && !true && (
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

            {volunteer && volunteer.length > 0 && !true && (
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

            {interests && interests.length > 0 && !true && (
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
