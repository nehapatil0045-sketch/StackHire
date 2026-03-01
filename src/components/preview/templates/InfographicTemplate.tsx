import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Briefcase, GraduationCap, Code, FolderKanban } from 'lucide-react';

export const InfographicTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    const accent = '#e11d48';

    return (
        <div className="min-h-[1123px] font-sans" style={{ background: '#fafafa' }}>
            {/* Top accent bar */}
            <div className="h-3 w-full" style={{ background: `linear-gradient(90deg, ${accent}, #3b82f6, #10b981, #f59e0b)` }} />

            <div className="p-8">
                {/* Header with circle avatar placeholder */}
                <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-white shrink-0" style={{ background: accent }}>
                        {personalInfo.fullName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{personalInfo.fullName}</h1>
                        <p className="text-lg" style={{ color: accent }}>{personalInfo.jobTitle}</p>
                        <div className="flex gap-4 mt-2 text-xs text-gray-500">
                            {personalInfo.email && <span>✉ {personalInfo.email}</span>}
                            {personalInfo.phone && <span>☎ {personalInfo.phone}</span>}
                            {personalInfo.location && <span>📍 {personalInfo.location}</span>}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    {/* Main content */}
                    <div className="col-span-2 space-y-6">
                        {personalInfo.summary && (
                            <div className="bg-white p-5 rounded-xl shadow-sm border-l-4" style={{ borderColor: accent }}>
                                <h2 className="font-bold text-gray-800 mb-2">About Me</h2>
                                <p className="text-sm text-gray-600">{personalInfo.summary}</p>
                            </div>
                        )}

                        {experiences.length > 0 && (
                            <div className="bg-white p-5 rounded-xl shadow-sm">
                                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <Briefcase size={18} style={{ color: accent }} /> Experience
                                </h2>
                                <div className="space-y-4">
                                    {experiences.map((exp) => (
                                        <div key={exp.id} className="flex gap-4">
                                            <div className="w-3 h-3 rounded-full mt-1.5 shrink-0" style={{ background: accent }} />
                                            <div>
                                                <h3 className="font-bold">{exp.position}</h3>
                                                <p className="text-sm" style={{ color: accent }}>{exp.company}</p>
                                                <p className="text-xs text-gray-400">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                                                <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {projects.length > 0 && (
                            <div className="bg-white p-5 rounded-xl shadow-sm">
                                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <FolderKanban size={18} style={{ color: accent }} /> Projects
                                </h2>
                                <div className="grid grid-cols-2 gap-3">
                                    {projects.map((proj) => (
                                        <div key={proj.id} className="p-3 bg-gray-50 rounded-lg">
                                            <h3 className="font-bold text-sm">{proj.name}</h3>
                                            <p className="text-xs text-gray-500">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <GraduationCap size={18} style={{ color: accent }} /> Education
                            </h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="mb-3">
                                    <h3 className="font-semibold text-sm">{edu.degree}</h3>
                                    <p className="text-xs" style={{ color: accent }}>{edu.school}</p>
                                    <p className="text-xs text-gray-400">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Code size={18} style={{ color: accent }} /> Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ background: accent }}>
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="border-l-4 mb-6">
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
                <div className="border-l-4 mb-6">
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
                        <div key={idx} className="border-l-4 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="border-l-4 mb-6">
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
                <div className="border-l-4 mb-6">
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
                <div className="border-l-4 mb-6">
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
                <div className="border-l-4 mb-6">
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
