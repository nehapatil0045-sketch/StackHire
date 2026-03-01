import React from 'react';
import { ResumeData } from '../../../types/resume';

export const HeaderFocusTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-white text-gray-800 font-sans p-10 min-h-[1123px]">
            {/* Large Header */}
            <header className="mb-12 text-center pb-10 border-b-4 border-black">
                <h1 className="text-6xl font-black uppercase tracking-tighter mb-3">{personalInfo.fullName || 'Your Name'}</h1>
                <p className="text-2xl text-gray-500 mb-4">{personalInfo.jobTitle || 'Professional Title'}</p>
                <div className="flex justify-center gap-6 text-sm text-gray-600">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                    {personalInfo.location && <span>• {personalInfo.location}</span>}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-10 text-center max-w-2xl mx-auto">
                    <p className="text-lg text-gray-600 italic">{personalInfo.summary}</p>
                </section>
            )}

            <div className="grid grid-cols-3 gap-10">
                <div className="col-span-2">
                    {experiences.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-xl font-black uppercase mb-5 pb-2 border-b-2 border-black">Experience</h2>
                            {experiences.map((exp) => (
                                <div key={exp.id} className="mb-6">
                                    <h3 className="font-bold text-lg">{exp.position}</h3>
                                    <p className="text-gray-600 font-medium">{exp.company}</p>
                                    <p className="text-sm text-gray-400">{formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}</p>
                                    {exp.description && <p className="text-sm mt-2">{exp.description}</p>}
                                </div>
                            ))}
                        </section>
                    )}
                    {projects.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-xl font-black uppercase mb-5 pb-2 border-b-2 border-black">Projects</h2>
                            {projects.map((proj) => (
                                <div key={proj.id} className="mb-4">
                                    <h3 className="font-bold">{proj.name}</h3>
                                    {proj.description && <p className="text-sm text-gray-600">{proj.description}</p>}
                                </div>
                            ))}
                        </section>
                    )}
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-xl font-black uppercase mb-5 pb-2 border-b-2 border-black">Education</h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="mb-4">
                                    <h3 className="font-bold">{edu.degree}</h3>
                                    <p className="text-gray-600">{edu.school}</p>
                                    <p className="text-sm text-gray-400">{formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
                <div>
                    {skills.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-black uppercase mb-4">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-xs px-2 py-1 bg-black text-white">{skill.name}</span>
                                ))}
                            </div>
                        </section>
                    )}
                    {languages && languages.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-black uppercase mb-4">Languages</h2>
                            {languages.map((lang) => (
                                <div key={lang.id} className="flex justify-between text-sm py-1">
                                    <span>{lang.name}</span>
                                    <span className="text-gray-400 capitalize">{lang.proficiency}</span>
                                </div>
                            ))}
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

            {volunteer && volunteer.length > 0 && !false && (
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
            
            {certifications && certifications.length > 0 && !false && (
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

            {interests && interests.length > 0 && !false && (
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
