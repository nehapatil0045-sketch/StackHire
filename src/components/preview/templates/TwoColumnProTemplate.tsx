import React from 'react';
import { ResumeData } from '../../../types/resume';

export const TwoColumnProTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-white text-gray-800 font-sans p-8 min-h-[1123px]">
            <div className="flex min-h-full">
                {/* Left Sidebar */}
                <div className="w-1/3 bg-slate-800 text-white p-6">
                    {personalInfo.photoUrl && (
                        <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white/20">
                            <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                        </div>
                    )}

                    <h1 className="text-2xl font-bold text-center mb-2">{personalInfo.fullName || 'Your Name'}</h1>
                    <p className="text-center text-slate-400 text-sm mb-6">{personalInfo.jobTitle || 'Professional Title'}</p>

                    <div className="space-y-4 text-sm">
                        {personalInfo.email && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">✉</span>
                                <span className="text-xs break-all">{personalInfo.email}</span>
                            </div>
                        )}
                        {personalInfo.phone && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">☎</span>
                                <span>{personalInfo.phone}</span>
                            </div>
                        )}
                        {personalInfo.location && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">⌖</span>
                                <span>{personalInfo.location}</span>
                            </div>
                        )}
                        {personalInfo.website && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">🌐</span>
                                <span className="text-xs">{personalInfo.website.replace(/^https?:\/\//, '')}</span>
                            </div>
                        )}
                        {personalInfo.socialLinks.linkedin && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-500">in</span>
                                <span className="text-xs">{personalInfo.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}</span>
                            </div>
                        )}
                    </div>

                    {/* Skills in Sidebar */}
                    {skills.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-xs px-2 py-1 bg-white/10 rounded">{skill.name}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Languages in Sidebar */}
                    {languages && languages.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Languages</h2>
                            {languages.map((lang) => (
                                <div key={lang.id} className="flex justify-between text-sm py-1">
                                    <span>{lang.name}</span>
                                    <span className="text-slate-400 capitalize">{lang.proficiency}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Certifications */}
                    {certifications && certifications.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Certifications</h2>
                            {certifications.map((cert) => (
                                <div key={cert.id} className="mb-3">
                                    <p className="text-sm font-medium">{cert.name}</p>
                                    <p className="text-xs text-slate-400">{cert.issuer}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Interests */}
                    {interests && interests.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Interests</h2>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-xs px-2 py-1 bg-white/10 rounded">{interest.name}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Content */}
                <div className="w-2/3 p-6">
                    {personalInfo.summary && (
                        <section className="mb-8">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">About</h2>
                            <p className="text-gray-600 leading-relaxed">{personalInfo.summary}</p>
                        </section>
                    )}

                    {experiences.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Work Experience</h2>
                            <div className="space-y-5">
                                {experiences.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                                            <span className="text-sm text-slate-400">{formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                                        </div>
                                        <p className="text-slate-600">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                                        {exp.description && <p className="text-sm text-gray-600 mt-2">{exp.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Projects</h2>
                            <div className="space-y-3">
                                {projects.map((proj) => (
                                    <div key={proj.id}>
                                        <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                                        {proj.description && <p className="text-sm text-gray-600">{proj.description}</p>}
                                        {proj.technologies && proj.technologies.length > 0 && (
                                            <div className="flex gap-1 mt-1">
                                                {proj.technologies.map((tech, i) => (
                                                    <span key={i} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{tech}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Education</h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="mb-3">
                                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                                    <p className="text-slate-600 text-sm">{edu.school}</p>
                                    <p className="text-sm text-slate-400">{formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                                </div>
                            ))}
                        </section>
                    )}

                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Volunteer</h2>
                            {volunteer.map((vol) => (
                                <div key={vol.id} className="mb-3">
                                    <h3 className="font-semibold text-gray-900">{vol.role}</h3>
                                    <p className="text-slate-600 text-sm">{vol.organization}</p>
                                    <p className="text-sm text-slate-400">{formatDate(vol.startDate)} – {vol.current ? 'Present' : formatDate(vol.endDate)}</p>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mt-8 mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    
                    {personalInfo?.socialLinks?.github && <span><strong>GitHub:</strong> {personalInfo.socialLinks.github}</span>}
                    {personalInfo?.dateOfBirth && <span><strong>DOB:</strong> {personalInfo.dateOfBirth}</span>}
                    {personalInfo?.nationality && <span><strong>Nationality:</strong> {personalInfo.nationality}</span>}
                    {personalInfo?.visaStatus && <span><strong>Visa:</strong> {personalInfo.visaStatus}</span>}
                    {personalInfo?.expectedSalary && <span><strong>Expected Salary:</strong> {personalInfo.expectedSalary}</span>}
                </div>
            </div>
        
            {/* INJECTED SECTIONS */}
            {projects && projects.length > 0 && !true && (
                <div className="mt-8 mb-6">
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
                        <div key={idx} className="mt-8 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !true && (
                <div className="mt-8 mb-6">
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
                <div className="mt-8 mb-6">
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
                <div className="mt-8 mb-6">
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
                <div className="mt-8 mb-6">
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
