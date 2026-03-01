import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export const TimelineTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-gray-50 text-gray-800 min-h-[1123px] font-sans">
            <header className="bg-white p-10 text-center border-b">
                <h1 className="text-4xl font-bold tracking-tight mb-2">{personalInfo.fullName}</h1>
                <p className="text-gray-500 mb-4">{personalInfo.jobTitle}</p>
                <div className="flex justify-center gap-6 text-sm text-gray-500">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                </div>
            </header>

            <div className="p-10 max-w-3xl mx-auto">
                {personalInfo.summary && (
                    <section className="mb-10 text-center">
                        <p className="text-gray-600 italic">{personalInfo.summary}</p>
                    </section>
                )}

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300" />

                    {/* Experience entries */}
                    {experiences.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-lg font-bold mb-6 ml-12">Experience</h2>
                            {experiences.map((exp, idx) => (
                                <div key={exp.id} className="relative pl-12 mb-6">
                                    <div className="absolute left-2.5 w-3 h-3 rounded-full bg-gray-800 border-4 border-gray-50" />
                                    <div className="bg-white p-4 rounded-lg shadow-sm">
                                        <span className="text-xs font-bold text-gray-400 block mb-1">{exp.startDate} → {exp.current ? 'Now' : exp.endDate}</span>
                                        <h3 className="font-bold">{exp.position}</h3>
                                        <p className="text-sm text-gray-600">{exp.company}</p>
                                        <p className="text-sm mt-2 text-gray-600">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Education entries */}
                    {education.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-lg font-bold mb-6 ml-12">Education</h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="relative pl-12 mb-6">
                                    <div className="absolute left-2.5 w-3 h-3 rounded-full bg-blue-500 border-4 border-gray-50" />
                                    <div className="bg-white p-4 rounded-lg shadow-sm">
                                        <span className="text-xs font-bold text-gray-400 block mb-1">{edu.startDate} → {edu.endDate}</span>
                                        <h3 className="font-bold">{edu.degree}</h3>
                                        <p className="text-sm text-gray-600">{edu.school}</p>
                                    </div>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Skills */}
                    <section>
                        <h2 className="text-lg font-bold mb-6 ml-12">Skills</h2>
                        <div className="bg-white p-4 rounded-lg shadow-sm ml-12">
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="px-3 py-1 bg-gray-100 rounded-full text-sm">{skill.name}</span>
                                ))}
                            </div>
                        </div>
                    </section>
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
            {projects && projects.length > 0 && !false && (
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
