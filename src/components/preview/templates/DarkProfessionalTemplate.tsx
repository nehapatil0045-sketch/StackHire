import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const DarkProfessionalTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-[#1a1a2e] text-gray-300 font-sans p-10 min-h-[1123px]">
            {/* Header */}
            <header className="mb-10 pb-8 border-b border-gray-700">
                <h1 className="text-4xl font-bold text-white mb-2">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <p className="text-lg text-teal-400 font-medium">{personalInfo.jobTitle || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-6 text-sm mt-6">
                    {personalInfo.email && (
                        <span className="flex items-center gap-2 text-gray-400">
                            <Mail size={14} className="text-teal-400" />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="flex items-center gap-2 text-gray-400">
                            <Phone size={14} className="text-teal-400" />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.location && (
                        <span className="flex items-center gap-2 text-gray-400">
                            <MapPin size={14} className="text-teal-400" />
                            {personalInfo.location}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="flex items-center gap-2 text-gray-400">
                            <Globe size={14} className="text-teal-400" />
                            {personalInfo.website}
                        </span>
                    )}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-3">Summary</h2>
                    <p className="text-gray-400 leading-relaxed">{personalInfo.summary}</p>
                </section>
            )}

            {experiences.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-5">Experience</h2>
                    <div className="space-y-6">
                        {experiences.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{exp.position}</h3>
                                        <p className="text-teal-400">{exp.company}</p>
                                    </div>
                                    <span className="text-sm text-gray-500">{formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                                </div>
                                {exp.description && <p className="text-gray-400 text-sm">{exp.description}</p>}
                                {exp.highlights && exp.highlights.filter(Boolean).length > 0 && (
                                    <ul className="mt-2 text-gray-400 text-sm space-y-1">
                                        {exp.highlights.filter(Boolean).map((h, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-teal-400 mt-1">•</span>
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

            {projects.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-5">Projects</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {projects.map((proj) => (
                            <div key={proj.id} className="bg-[#16213e] p-4 rounded-lg">
                                <h3 className="font-semibold text-white mb-1">{proj.name}</h3>
                                {proj.description && <p className="text-gray-400 text-sm mb-2">{proj.description}</p>}
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex gap-2 flex-wrap">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-teal-500/20 text-teal-400 rounded">{tech}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2 space-y-10">
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-5">Education</h2>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <h3 className="font-semibold text-white">{edu.degree}</h3>
                                        <p className="text-teal-400 text-sm">{edu.school}</p>
                                        <p className="text-gray-500 text-sm">{formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-5">Volunteer</h2>
                            <div className="space-y-3">
                                {volunteer.map((vol) => (
                                    <div key={vol.id}>
                                        <h3 className="font-semibold text-white">{vol.role}</h3>
                                        <p className="text-teal-400 text-sm">{vol.organization}</p>
                                        <p className="text-gray-500 text-sm">{formatDate(vol.startDate)} – {vol.current ? 'Present' : formatDate(vol.endDate)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-8">
                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-4">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-sm px-3 py-1.5 bg-[#16213e] text-gray-300 rounded">{skill.name}</span>
                                ))}
                            </div>
                        </section>
                    )}
                    {languages && languages.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-4">Languages</h2>
                            {languages.map((lang) => (
                                <div key={lang.id} className="flex justify-between text-sm py-1">
                                    <span className="text-gray-300">{lang.name}</span>
                                    <span className="text-teal-400 capitalize">{lang.proficiency}</span>
                                </div>
                            ))}
                        </section>
                    )}
                    {certifications && certifications.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-4">Certifications</h2>
                            {certifications.map((cert) => (
                                <div key={cert.id} className="mb-3">
                                    <p className="text-sm text-white">{cert.name}</p>
                                    <p className="text-xs text-gray-500">{cert.issuer}</p>
                                </div>
                            ))}
                        </section>
                    )}
                    {interests && interests.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-teal-400 mb-4">Interests</h2>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-sm px-3 py-1.5 bg-[#16213e] text-gray-300 rounded">{interest.name}</span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        
            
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
