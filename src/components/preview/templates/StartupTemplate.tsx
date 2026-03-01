import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const StartupTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-white min-h-[1123px] font-sans text-gray-800">
            {/* Indigo header */}
            <header className="bg-gradient-to-r from-indigo-600 to-purple-600 p-10 text-white">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName}</h1>
                        <p className="text-lg opacity-90 mb-4">{personalInfo.jobTitle}</p>
                        <div className="flex gap-4 text-sm">
                            {personalInfo.email && <span className="flex items-center gap-1"><Mail size={14} /> {personalInfo.email}</span>}
                            {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={14} /> {personalInfo.phone}</span>}
                            {personalInfo.location && <span className="flex items-center gap-1"><MapPin size={14} /> {personalInfo.location}</span>}
                        </div>
                    </div>
                    <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                        <span className="text-sm font-bold">OPEN TO WORK</span>
                    </div>
                </div>
            </header>

            <div className="p-10 grid grid-cols-3 gap-10">
                <div className="col-span-2 space-y-10">
                    {personalInfo.summary && (
                        <section>
                            <h2 className="text-lg font-bold text-indigo-600 mb-4">About Me</h2>
                            <p className="text-gray-600">{personalInfo.summary}</p>
                        </section>
                    )}

                    {experiences.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-indigo-600 mb-4">Where I've Worked</h2>
                            <div className="space-y-6">
                                {experiences.map((exp) => (
                                    <div key={exp.id} className="border-l-2 border-indigo-200 pl-4">
                                        <h3 className="font-bold text-gray-900">{exp.position}</h3>
                                        <p className="text-indigo-600 text-sm">{exp.company}</p>
                                        <p className="text-xs text-gray-400 mb-2">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</p>
                                        <p className="text-sm text-gray-600">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-indigo-600 mb-4">Cool Stuff I've Built</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="bg-gray-50 p-4 rounded-lg">
                                        <h3 className="font-bold text-gray-800">{proj.name}</h3>
                                        <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
                                        {proj.link && <a href={proj.link} className="text-indigo-600 text-xs">View →</a>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Education</h2>
                        {education.map((edu) => (
                            <div key={edu.id} className="mb-4">
                                <h3 className="font-semibold">{edu.degree}</h3>
                                <p className="text-sm text-indigo-600">{edu.school}</p>
                                <p className="text-xs text-gray-400">{edu.startDate} — {edu.endDate}</p>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Superpowers</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span key={skill.id} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="border-l-2 border-indigo-200 mb-6">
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
                <div className="border-l-2 border-indigo-200 mb-6">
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
                        <div key={idx} className="border-l-2 border-indigo-200 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="border-l-2 border-indigo-200 mb-6">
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
                <div className="border-l-2 border-indigo-200 mb-6">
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
                <div className="border-l-2 border-indigo-200 mb-6">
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
                <div className="border-l-2 border-indigo-200 mb-6">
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
