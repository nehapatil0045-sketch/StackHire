import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const HackerTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="min-h-[1123px] text-green-400 font-mono p-8" style={{ background: '#0d1117' }}>
            {/* Terminal-style header */}
            <div className="border border-green-500/30 rounded-t-lg overflow-hidden">
                <div className="bg-green-900/30 px-4 py-2 flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="p-6">
                    <p className="text-green-500 mb-2">$ whoami</p>
                    <h1 className="text-4xl font-bold text-white mb-2">{personalInfo.fullName}</h1>
                    <p className="text-green-400 text-lg mb-4">➜ {personalInfo.jobTitle}</p>

                    <div className="text-sm space-y-1 text-green-500/70">
                        {personalInfo.email && <p><span className="text-green-600">email:</span> {personalInfo.email}</p>}
                        {personalInfo.phone && <p><span className="text-green-600">phone:</span> {personalInfo.phone}</p>}
                        {personalInfo.location && <p><span className="text-green-600">location:</span> {personalInfo.location}</p>}
                        {personalInfo.website && <p><span className="text-green-600">web:</span> {personalInfo.website}</p>}
                    </div>
                </div>
            </div>

            {/* Summary */}
            {personalInfo.summary && (
                <div className="border border-green-500/30 mt-6 p-4">
                    <p className="text-green-500 mb-2">$ cat summary.txt</p>
                    <p className="text-green-300">{personalInfo.summary}</p>
                </div>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <div className="border border-green-500/30 mt-6 p-4">
                    <p className="text-green-500 mb-4">$ ls experience/</p>
                    <div className="space-y-4">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="pl-4 border-l-2 border-green-500/30">
                                <div className="flex justify-between">
                                    <h3 className="text-white font-bold">{exp.position}</h3>
                                    <span className="text-green-500/50 text-sm">[{exp.startDate} - {exp.current ? 'current' : exp.endDate}]</span>
                                </div>
                                <p className="text-green-400 text-sm">➜ {exp.company}</p>
                                <p className="text-green-500/70 text-sm mt-2">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 gap-6 mt-6">
                {/* Education */}
                <div className="border border-green-500/30 p-4">
                    <p className="text-green-500 mb-4">$ cat education.txt</p>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-3">
                            <h3 className="text-white">{edu.degree}</h3>
                            <p className="text-green-400 text-sm">{edu.school}</p>
                            <p className="text-green-500/50 text-xs">{edu.startDate} - {edu.endDate}</p>
                        </div>
                    ))}
                </div>

                {/* Skills */}
                <div className="border border-green-500/30 p-4">
                    <p className="text-green-500 mb-4">$ cat skills.json</p>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <span key={skill.id} className="text-green-300 bg-green-900/30 px-2 py-1 text-xs">
                                "{skill.name}": {skill.level}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Projects */}
            {projects.length > 0 && (
                <div className="border border-green-500/30 mt-6 p-4">
                    <p className="text-green-500 mb-4">$ ls projects/</p>
                    <div className="grid grid-cols-2 gap-4">
                        {projects.map((proj) => (
                            <div key={proj.id} className="bg-green-900/20 p-3">
                                <h3 className="text-white font-bold">{proj.name}</h3>
                                <p className="text-green-500/70 text-xs">{proj.description}</p>
                                {proj.link && <a href={proj.link} className="text-green-400 text-xs">↗ {proj.link}</a>}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <p className="text-green-500/30 mt-6">$ _</p>
        
            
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
                    <h2 className="text-green-500 mb-4">Projects</h2>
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
                            <h2 className="text-green-500 mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="mb-6">
                    <h2 className="text-green-500 mb-4">Volunteer Work</h2>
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
                    <h2 className="text-green-500 mb-4">Certifications</h2>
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
                    <h2 className="text-green-500 mb-4">Awards</h2>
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
                    <h2 className="text-green-500 mb-4">Interests</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {interests.map(i => i.name).join(', ')}
                    </p>
                </div>
            )}
            {/* END INJECTED SECTIONS */}
</div>
    );
};
