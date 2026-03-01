import React from 'react';
import { ResumeData } from '../../../types/resume';

export const ClassicProfessionalTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-white text-gray-900 font-serif p-10 min-h-[1123px]">
            <header className="text-center mb-10 pb-6 border-b border-gray-300">
                <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName || 'Your Name'}</h1>
                <p className="text-lg text-gray-600">{personalInfo.jobTitle || 'Professional Title'}</p>
                <div className="mt-4 text-sm text-gray-600">
                    {personalInfo.email} {personalInfo.phone && `| ${personalInfo.phone}`} {personalInfo.location && `| ${personalInfo.location}`}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">PROFESSIONAL SUMMARY</h2>
                    <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
                </section>
            )}

            {experiences.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">PROFESSIONAL EXPERIENCE</h2>
                    {experiences.map((exp) => (
                        <div key={exp.id} className="mb-5">
                            <div className="flex justify-between">
                                <h3 className="font-bold">{exp.position}</h3>
                                <span className="text-gray-600">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                            </div>
                            <p className="text-gray-700">{exp.company}</p>
                            {exp.description && <p className="text-gray-700 mt-2">{exp.description}</p>}
                        </div>
                    ))}
                </section>
            )}

            {projects.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">PROJECTS</h2>
                    {projects.map((proj) => (
                        <div key={proj.id} className="mb-4">
                            <h3 className="font-bold">{proj.name}</h3>
                            {proj.description && <p className="text-gray-700">{proj.description}</p>}
                        </div>
                    ))}
                </section>
            )}

            {education.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">EDUCATION</h2>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-3">
                            <h3 className="font-bold">{edu.degree}</h3>
                            <p className="text-gray-700">{edu.school} | {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                        </div>
                    ))}
                </section>
            )}

            {skills.length > 0 && (
                <section>
                    <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-4">SKILLS</h2>
                    <p className="text-gray-700">{skills.map(s => s.name).join(' | ')}</p>
                </section>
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
            {projects && projects.length > 0 && !true && (
                <div className="mb-8 mb-6">
                    <h2 className="text-gray-700">Projects</h2>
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
                            <h2 className="text-gray-700">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-8 mb-6">
                    <h2 className="text-gray-700">Volunteer Work</h2>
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
                <div className="mb-8 mb-6">
                    <h2 className="text-gray-700">Certifications</h2>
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
                <div className="mb-8 mb-6">
                    <h2 className="text-gray-700">Awards</h2>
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
                    <h2 className="text-gray-700">Interests</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {interests.map(i => i.name).join(', ')}
                    </p>
                </div>
            )}
            {/* END INJECTED SECTIONS */}
</div>
    );
};
