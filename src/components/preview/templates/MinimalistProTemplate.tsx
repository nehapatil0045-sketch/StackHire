import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const MinimalistProTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-white text-gray-900 font-sans p-10 min-h-[1123px]">
            {/* Header */}
            <header className="mb-10 pb-8 border-b border-gray-200">
                <h1 className="text-4xl font-light tracking-tight text-gray-900 mb-3">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <p className="text-lg text-gray-500 mb-5">{personalInfo.jobTitle || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                    {personalInfo.email && (
                        <span className="flex items-center gap-2">
                            <Mail size={14} className="text-gray-400" />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="flex items-center gap-2">
                            <Phone size={14} className="text-gray-400" />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.location && (
                        <span className="flex items-center gap-2">
                            <MapPin size={14} className="text-gray-400" />
                            {personalInfo.location}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="flex items-center gap-2">
                            <Globe size={14} className="text-gray-400" />
                            {personalInfo.website}
                        </span>
                    )}
                </div>

                {(personalInfo.socialLinks.linkedin || personalInfo.socialLinks.github) && (
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                        {personalInfo.socialLinks.linkedin && (
                            <span className="flex items-center gap-2">
                                <Linkedin size={14} />
                                {personalInfo.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
                            </span>
                        )}
                        {personalInfo.socialLinks.github && (
                            <span className="flex items-center gap-2">
                                <Github size={14} />
                                {personalInfo.socialLinks.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}
                            </span>
                        )}
                    </div>
                )}
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-10">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Summary</h2>
                    <p className="text-gray-600 leading-relaxed">{personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Experience</h2>
                    <div className="space-y-6">
                        {experiences.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                                        <p className="text-gray-500">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </span>
                                </div>
                                {exp.description && <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>}
                                {exp.highlights && exp.highlights.filter(Boolean).length > 0 && (
                                    <ul className="mt-2 text-gray-600 text-sm space-y-1">
                                        {exp.highlights.filter(Boolean).map((h, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-gray-400 mt-1">•</span>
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
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Projects</h2>
                    <div className="space-y-4">
                        {projects.map((proj) => (
                            <div key={proj.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-base font-medium text-gray-900">{proj.name}</h3>
                                    {proj.link && <a href={proj.link} className="text-sm text-blue-600 hover:underline">{proj.link.replace(/^https?:\/\//, '')}</a>}
                                </div>
                                {proj.role && <p className="text-sm text-gray-500 mb-1">{proj.role}</p>}
                                {proj.description && <p className="text-gray-600 text-sm">{proj.description}</p>}
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex gap-2 mt-2 flex-wrap">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">{tech}</span>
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
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Education</h2>
                            <div className="space-y-5">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <h3 className="font-medium text-gray-900">{edu.degree}</h3>
                                        <p className="text-gray-500 text-sm">{edu.school}{edu.location && ` · ${edu.location}`}</p>
                                        <p className="text-sm text-gray-400">
                                            {formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}
                                            {edu.gpa && ` · GPA: ${edu.gpa}`}
                                        </p>
                                        {edu.coursework && edu.coursework.length > 0 && (
                                            <p className="text-xs text-gray-500 mt-1">Coursework: {edu.coursework.join(', ')}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Volunteer */}
                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Volunteer</h2>
                            <div className="space-y-4">
                                {volunteer.map((vol) => (
                                    <div key={vol.id}>
                                        <h3 className="font-medium text-gray-900">{vol.role}</h3>
                                        <p className="text-gray-500 text-sm">{vol.organization}{vol.location && ` · ${vol.location}`}</p>
                                        <p className="text-sm text-gray-400">
                                            {formatDate(vol.startDate)} – {vol.current ? 'Present' : formatDate(vol.endDate)}
                                        </p>
                                        {vol.description && <p className="text-gray-600 text-sm mt-1">{vol.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-10">
                    {/* Skills */}
                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-sm px-3 py-1.5 bg-gray-50 text-gray-700 rounded-full">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {languages && languages.length > 0 && (
                        <section>
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Languages</h2>
                            <div className="space-y-2">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex justify-between text-sm">
                                        <span className="text-gray-700">{lang.name}</span>
                                        <span className="text-gray-400 capitalize">{lang.proficiency}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {certifications && certifications.length > 0 && (
                        <section>
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Certifications</h2>
                            <div className="space-y-3">
                                {certifications.map((cert) => (
                                    <div key={cert.id}>
                                        <p className="text-sm font-medium text-gray-900">{cert.name}</p>
                                        <p className="text-xs text-gray-500">{cert.issuer} · {formatDate(cert.date)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Interests */}
                    {interests && interests.length > 0 && (
                        <section>
                            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Interests</h2>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-sm px-3 py-1.5 bg-gray-50 text-gray-700 rounded-full">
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
