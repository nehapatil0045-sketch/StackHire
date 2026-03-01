import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const CreativeTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA'];

    return (
        <div className="min-h-[1123px] font-sans" style={{ background: '#FFF8F0' }}>
            {/* Colorful Header */}
            <header className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #556270 100%)' }}>
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20" style={{ background: '#FFE66D', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-20" style={{ background: '#4ECDC4', transform: 'translate(-30%, 30%)' }} />

                <div className="p-10 relative z-10">
                    <h1 className="text-5xl font-bold text-white tracking-tight leading-none mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
                        {personalInfo.fullName}
                    </h1>
                    {personalInfo.jobTitle && (
                        <p className="text-xl font-medium text-white/90 mb-6 tracking-wide">
                            {personalInfo.jobTitle}
                        </p>
                    )}
                    <div className="flex flex-wrap gap-3">
                        {personalInfo.email && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                                <Mail size={14} />
                                <span>{personalInfo.email}</span>
                            </div>
                        )}
                        {personalInfo.phone && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                                <Phone size={14} />
                                <span>{personalInfo.phone}</span>
                            </div>
                        )}
                        {personalInfo.location && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                                <MapPin size={14} />
                                <span>{personalInfo.location}</span>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="p-10">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="mb-10 p-6 rounded-2xl bg-white shadow-lg" style={{ borderLeft: '6px solid #FF6B6B' }}>
                        <p className="text-base leading-relaxed text-gray-700">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {experiences.length > 0 && (
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full" style={{ background: '#FF6B6B' }} />
                            <span style={{ color: '#556270' }}>Experience</span>
                        </h2>
                        <div className="space-y-6">
                            {experiences.map((exp, idx) => (
                                <div key={exp.id} className="bg-white p-5 rounded-xl shadow-md" style={{ borderTop: `4px solid ${colors[idx % colors.length]}` }}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-bold" style={{ color: '#556270' }}>{exp.position}</h3>
                                            <p className="text-sm font-medium" style={{ color: colors[idx % colors.length] }}>{exp.company}</p>
                                        </div>
                                        <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <p className="text-sm mt-3 text-gray-600 whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-10">
                    {/* Education */}
                    <section>
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full" style={{ background: '#4ECDC4' }} />
                            <span style={{ color: '#556270' }}>Education</span>
                        </h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="bg-white p-4 rounded-xl shadow-md">
                                    <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                                    <p className="text-sm" style={{ color: '#4ECDC4' }}>{edu.school}</p>
                                    <p className="text-xs text-gray-500 mt-1">{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section>
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full" style={{ background: '#FFE66D' }} />
                            <span style={{ color: '#556270' }}>Skills</span>
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, idx) => (
                                <div
                                    key={skill.id}
                                    className="px-4 py-2 rounded-full text-sm font-bold text-white shadow-md"
                                    style={{ background: colors[idx % colors.length] }}
                                >
                                    {skill.name}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Projects */}
                {projects.length > 0 && (
                    <section className="mt-10">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full" style={{ background: '#95E1D3' }} />
                            <span style={{ color: '#556270' }}>Projects</span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj) => (
                                <div key={proj.id} className="bg-white p-4 rounded-xl shadow-md">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="font-bold" style={{ color: '#556270' }}>{proj.name}</h3>
                                        {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} style={{ color: '#FF6B6B' }} /></a>}
                                    </div>
                                    <p className="text-sm text-gray-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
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
