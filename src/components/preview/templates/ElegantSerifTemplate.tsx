import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const ElegantSerifTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-[#fdfbf7] text-[#2d2a26] font-serif p-10 min-h-[1123px]">
            {/* Header */}
            <header className="mb-10 pb-8 border-b-2 border-[#c9a962]">
                <h1 className="text-5xl font-normal tracking-wide mb-2 text-[#1a1a1a]">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <p className="text-lg text-[#c9a962] font-normal italic">{personalInfo.jobTitle || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-6 text-sm mt-6 text-[#5a5a5a]">
                    {personalInfo.email && (
                        <span className="flex items-center gap-2">
                            <Mail size={14} className="text-[#c9a962]" />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="flex items-center gap-2">
                            <Phone size={14} className="text-[#c9a962]" />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.location && (
                        <span className="flex items-center gap-2">
                            <MapPin size={14} className="text-[#c9a962]" />
                            {personalInfo.location}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="flex items-center gap-2">
                            <Globe size={14} className="text-[#c9a962]" />
                            {personalInfo.website}
                        </span>
                    )}
                </div>

                {(personalInfo.socialLinks.linkedin || personalInfo.socialLinks.github) && (
                    <div className="flex gap-4 mt-3 text-sm text-[#5a5a5a]">
                        {personalInfo.socialLinks.linkedin && (
                            <span className="flex items-center gap-2">
                                <Linkedin size={14} className="text-[#c9a962]" />
                                {personalInfo.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
                            </span>
                        )}
                        {personalInfo.socialLinks.github && (
                            <span className="flex items-center gap-2">
                                <Github size={14} className="text-[#c9a962]" />
                                {personalInfo.socialLinks.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}
                            </span>
                        )}
                    </div>
                )}
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-4 border-b border-[#c9a962] pb-2">
                        Professional Profile
                    </h2>
                    <p className="text-[#4a4a4a] leading-8 italic">{personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-6 border-b border-[#c9a962] pb-2">
                        Professional Experience
                    </h2>
                    <div className="space-y-8">
                        {experiences.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-3">
                                    <div>
                                        <h3 className="text-xl font-normal text-[#1a1a1a]">{exp.position}</h3>
                                        <p className="text-[#c9a962] italic">{exp.company}{exp.location && ` — ${exp.location}`}</p>
                                    </div>
                                    <span className="text-sm text-[#8a8a8a] italic">
                                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </span>
                                </div>
                                {exp.description && <p className="text-[#4a4a4a] leading-7">{exp.description}</p>}
                                {exp.highlights && exp.highlights.filter(Boolean).length > 0 && (
                                    <ul className="mt-3 text-[#4a4a4a] space-y-2">
                                        {exp.highlights.filter(Boolean).map((h, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <span className="text-[#c9a962] mt-1">❧</span>
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-6 border-b border-[#c9a962] pb-2">
                        Notable Projects
                    </h2>
                    <div className="space-y-5">
                        {projects.map((proj) => (
                            <div key={proj.id} className="bg-white p-5 shadow-sm">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-normal text-[#1a1a1a]">{proj.name}</h3>
                                    {proj.link && <a href={proj.link} className="text-sm text-[#c9a962] hover:underline italic">{proj.link.replace(/^https?:\/\//, '')}</a>}
                                </div>
                                {proj.role && <p className="text-sm text-[#8a8a8a] italic mb-2">{proj.role}</p>}
                                {proj.description && <p className="text-[#4a4a4a]">{proj.description}</p>}
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex gap-2 mt-3 flex-wrap">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-3 py-1 bg-[#fdfbf7] text-[#5a5a5a] border border-[#c9a962]/30 rounded-full">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="grid grid-cols-3 gap-10">
                {/* Left Column */}
                <div className="col-span-2 space-y-10">
                    {/* Education */}
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-6 border-b border-[#c9a962] pb-2">
                                Education
                            </h2>
                            <div className="space-y-6">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <h3 className="text-lg font-normal text-[#1a1a1a]">{edu.degree}</h3>
                                        <p className="text-[#c9a962] italic">{edu.school}{edu.location && ` — ${edu.location}`}</p>
                                        <p className="text-sm text-[#8a8a8a] italic">
                                            {formatDate(edu.startDate)} — {edu.current ? 'Present' : formatDate(edu.endDate)}
                                            {edu.gpa && ` · ${edu.gpa}`}
                                        </p>
                                        {edu.fieldOfStudy && <p className="text-sm text-[#5a5a5a] mt-1">{edu.fieldOfStudy}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Volunteer */}
                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-6 border-b border-[#c9a962] pb-2">
                                Community Involvement
                            </h2>
                            <div className="space-y-4">
                                {volunteer.map((vol) => (
                                    <div key={vol.id}>
                                        <h3 className="text-base font-normal text-[#1a1a1a]">{vol.role}</h3>
                                        <p className="text-[#c9a962] italic">{vol.organization}</p>
                                        <p className="text-sm text-[#8a8a8a] italic">{formatDate(vol.startDate)} — {vol.current ? 'Present' : formatDate(vol.endDate)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Skills */}
                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-4 border-b border-[#c9a962] pb-2">
                                Core Competencies
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-sm px-4 py-2 bg-white text-[#4a4a4a] shadow-sm rounded-sm">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {languages && languages.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-4 border-b border-[#c9a962] pb-2">
                                Languages
                            </h2>
                            <div className="space-y-2">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex justify-between items-center">
                                        <span className="text-[#4a4a4a]">{lang.name}</span>
                                        <span className="text-xs px-2 py-1 bg-[#c9a962]/10 text-[#c9a962] rounded-sm capitalize">{lang.proficiency}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {certifications && certifications.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-4 border-b border-[#c9a962] pb-2">
                                Credentials
                            </h2>
                            <div className="space-y-3">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="bg-white p-3 shadow-sm">
                                        <p className="text-sm font-normal text-[#1a1a1a]">{cert.name}</p>
                                        <p className="text-xs text-[#c9a962] italic">{cert.issuer} · {formatDate(cert.date)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Interests */}
                    {interests && interests.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c9a962] mb-4 border-b border-[#c9a962] pb-2">
                                Personal Interests
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-sm px-3 py-1.5 bg-white text-[#5a5a5a] rounded-sm">
                                        {interest.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-10 mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    
                    
                    {personalInfo?.dateOfBirth && <span><strong>DOB:</strong> {personalInfo.dateOfBirth}</span>}
                    {personalInfo?.nationality && <span><strong>Nationality:</strong> {personalInfo.nationality}</span>}
                    {personalInfo?.visaStatus && <span><strong>Visa:</strong> {personalInfo.visaStatus}</span>}
                    {personalInfo?.expectedSalary && <span><strong>Expected Salary:</strong> {personalInfo.expectedSalary}</span>}
                </div>
            </div>
        
            {/* INJECTED SECTIONS */}
            {projects && projects.length > 0 && !true && (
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

            {volunteer && volunteer.length > 0 && !true && (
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
            
            {awards && awards.length > 0 && !false && (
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

            {interests && interests.length > 0 && !true && (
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
