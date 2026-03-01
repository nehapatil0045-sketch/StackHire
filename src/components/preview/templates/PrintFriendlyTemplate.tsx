import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const PrintFriendlyTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-white text-gray-900 min-h-[1123px] font-sans text-sm leading-snug">
            <header className="border-b-2 border-gray-300 pb-6 mb-6">
                <h1 className="text-3xl font-bold uppercase tracking-wide">{personalInfo.fullName}</h1>
                <p className="text-lg text-gray-600">{personalInfo.jobTitle}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">Summary</h2>
                    <p>{personalInfo.summary}</p>
                </section>
            )}

            {experiences.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">Experience</h2>
                    {experiences.map((exp) => (
                        <div key={exp.id} className="mb-4">
                            <div className="flex justify-between">
                                <span className="font-bold">{exp.position}</span>
                                <span className="text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <span className="text-gray-600">{exp.company}</span>
                            <p className="mt-1">{exp.description}</p>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-6 mb-6">
                <section>
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">Education</h2>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-2">
                            <span className="font-bold">{edu.degree}</span>
                            <div className="text-gray-600 text-xs">{edu.school} | {edu.startDate} - {edu.endDate}</div>
                        </div>
                    ))}
                </section>
                <section>
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">Skills</h2>
                    <p>{skills.map(s => s.name).join(' • ')}</p>
                </section>
            </div>

            {projects.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 pb-1 mb-2">Projects</h2>
                    {projects.map((proj) => (
                        <div key={proj.id} className="mb-2">
                            <span className="font-bold">{proj.name}</span>
                            <span className="text-gray-600"> - {proj.description}</span>
                        </div>
                    ))}
                </section>
            )}
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-6">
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
                <div className="mb-6">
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
                        <div key={idx} className="mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-6">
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
                <div className="mb-6">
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
                <div className="mb-6">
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
                <div className="mb-6">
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
