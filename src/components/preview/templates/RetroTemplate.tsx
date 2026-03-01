import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const RetroTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div
            className="min-h-[1123px] text-[#2D1B00]"
            style={{
                fontFamily: '"Georgia", "Times New Roman", serif',
                background: '#FDF6E3',
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(0,0,0,0.03) 28px)',
            }}
        >
            {/* Header */}
            <header className="text-center py-10 px-8 relative" style={{ borderBottom: '4px double #8B4513' }}>
                {/* Decorative corners */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#8B4513]" />
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#8B4513]" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#8B4513]" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#8B4513]" />

                <p className="text-xs uppercase tracking-[0.5em] text-[#8B4513] mb-3">— Curriculum Vitae —</p>
                <h1
                    className="text-5xl font-bold leading-none mb-3"
                    style={{ fontFamily: '"Georgia", serif', letterSpacing: '0.02em' }}
                >
                    {personalInfo.fullName}
                </h1>
                {personalInfo.jobTitle && (
                    <p className="text-lg italic text-[#8B4513] mb-5">
                        {personalInfo.jobTitle}
                    </p>
                )}
                <div className="flex justify-center flex-wrap gap-4 text-xs">
                    {personalInfo.email && (
                        <div className="flex items-center gap-1.5 text-[#5C3317]">
                            <Mail size={12} />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1.5 text-[#5C3317]">
                            <span className="text-[#8B4513]">•</span>
                            <Phone size={12} />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-1.5 text-[#5C3317]">
                            <span className="text-[#8B4513]">•</span>
                            <MapPin size={12} />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-1.5 text-[#5C3317]">
                            <span className="text-[#8B4513]">•</span>
                            <Globe size={12} />
                            <span>{personalInfo.website}</span>
                        </div>
                    )}
                </div>
            </header>

            <div className="px-10 py-8 space-y-8">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="text-center max-w-2xl mx-auto">
                        <div className="flex items-center gap-4 justify-center mb-4">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">Profile</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <p className="text-sm leading-relaxed italic text-[#5C3317]">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {experiences.length > 0 && (
                    <section>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">Professional Experience</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <div className="space-y-6">
                            {experiences.map((exp) => (
                                <div key={exp.id} className="relative pl-6" style={{ borderLeft: '2px solid #D2B48C' }}>
                                    <div
                                        className="absolute left-[-5px] top-1 w-2 h-2 rounded-full"
                                        style={{ background: '#8B4513' }}
                                    />
                                    <div className="flex justify-between items-start mb-1">
                                        <div>
                                            <h3 className="text-base font-bold leading-tight">{exp.position}</h3>
                                            <p className="text-xs italic text-[#8B4513]">{exp.company}{exp.location && `, ${exp.location}`}</p>
                                        </div>
                                        <span className="text-[10px] italic text-[#8B4513]/70 whitespace-nowrap">
                                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <p className="text-xs leading-relaxed mt-2 text-[#5C3317] whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Two Column */}
                <div className="grid grid-cols-2 gap-10">
                    {/* Education */}
                    <section>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">Education</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="p-3" style={{ background: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.15)' }}>
                                    <h3 className="text-xs font-bold leading-tight mb-1">{edu.degree}</h3>
                                    <p className="text-[10px] italic text-[#8B4513]">{edu.school}</p>
                                    <p className="text-[10px] text-[#8B4513]/50 mt-1">
                                        {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">Expertise</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <div
                                    key={skill.id}
                                    className="px-3 py-1 text-[10px] font-bold"
                                    style={{
                                        background: 'rgba(139, 69, 19, 0.08)',
                                        border: '1px solid #D2B48C',
                                        color: '#5C3317',
                                    }}
                                >
                                    {skill.name}
                                    <span className="ml-1 opacity-40">{'★'.repeat(skill.level)}{'☆'.repeat(5 - skill.level)}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Projects */}
                {projects.length > 0 && (
                    <section>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">Notable Projects</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj) => (
                                <div
                                    key={proj.id}
                                    className="p-4"
                                    style={{ background: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.15)' }}
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-xs font-bold">{proj.name}</h3>
                                        {proj.link && (
                                            <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[#8B4513]">
                                                <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-[10px] leading-relaxed italic text-[#5C3317]">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Custom Sections */}
                {(customSections || []).map((section) => (
                    <section key={section.id}>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#8B4513] font-bold">{section.title}</h2>
                            <div className="flex-1 h-[1px] bg-[#8B4513]/30" />
                        </div>
                        <p className="text-sm leading-relaxed text-[#5C3317] whitespace-pre-wrap">{section.content}</p>
                    </section>
                ))}

                {/* Footer ornament */}
                <div className="text-center pt-4">
                    <span className="text-[#8B4513]/30 text-lg">❧</span>
                </div>
            </div>
        
            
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
