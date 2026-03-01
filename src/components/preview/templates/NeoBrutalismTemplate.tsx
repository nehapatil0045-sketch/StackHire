import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const NeoBrutalismTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-[#E8E4DE] text-black p-8 font-sans min-h-[1123px]">
            {/* Header */}
            <header className="bg-[#FF6B6B] border-[3px] border-black rounded-2xl p-8 mb-6" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                <h1 className="text-5xl font-display font-black uppercase tracking-tighter leading-none mb-2 text-white">
                    {personalInfo.fullName}
                </h1>
                {personalInfo.jobTitle && (
                    <p className="text-lg font-bold text-black/70 mb-4">
                        {personalInfo.jobTitle}
                    </p>
                )}
                <div className="flex flex-wrap gap-3">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-bold" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            <Mail size={12} />
                            {personalInfo.email}
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-bold" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            <Phone size={12} />
                            {personalInfo.phone}
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-bold" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            <MapPin size={12} />
                            {personalInfo.location}
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-2 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-bold" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            <Globe size={12} />
                            {personalInfo.website}
                        </div>
                    )}
                </div>
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="bg-[#A8E6CF] border-[3px] border-black rounded-2xl p-6 mb-6" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                    <h2 className="text-lg font-display font-black uppercase mb-3 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                        About Me ✨
                    </h2>
                    <p className="text-sm leading-relaxed font-medium">
                        {personalInfo.summary}
                    </p>
                </section>
            )}

            <div className="grid grid-cols-3 gap-6">
                {/* Main Column */}
                <div className="col-span-2 space-y-6">
                    {/* Experience */}
                    {experiences.length > 0 && (
                        <section className="bg-[#FFD93D] border-[3px] border-black rounded-2xl p-6" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                            <h2 className="text-lg font-display font-black uppercase mb-4 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                                Experience 💼
                            </h2>
                            <div className="space-y-5">
                                {experiences.map((exp) => (
                                    <div key={exp.id} className="bg-white border-2 border-black rounded-xl p-4" style={{ boxShadow: '3px 3px 0px 0px #000' }}>
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-base font-black uppercase leading-tight">{exp.position}</h3>
                                                <p className="text-xs font-bold text-[#FF6B6B]">{exp.company}</p>
                                            </div>
                                            <span className="text-[10px] font-bold bg-black text-white rounded-full px-3 py-1 whitespace-nowrap">
                                                {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                            </span>
                                        </div>
                                        <p className="text-xs leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                        <section className="bg-[#C9B1FF] border-[3px] border-black rounded-2xl p-6" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                            <h2 className="text-lg font-display font-black uppercase mb-4 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                                Projects 🚀
                            </h2>
                            <div className="space-y-4">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="bg-white border-2 border-black rounded-xl p-4" style={{ boxShadow: '3px 3px 0px 0px #000' }}>
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="text-sm font-black uppercase">{proj.name}</h3>
                                            {proj.link && (
                                                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[#FF6B6B]">
                                                    <ExternalLink size={14} />
                                                </a>
                                            )}
                                        </div>
                                        <p className="text-[11px] leading-relaxed">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Custom Sections */}
                    {(customSections || []).map((section) => (
                        <section key={section.id} className="bg-[#FFB5E8] border-[3px] border-black rounded-2xl p-6" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                            <h2 className="text-lg font-display font-black uppercase mb-3 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                                {section.title}
                            </h2>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </section>
                    ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Skills */}
                    <section className="bg-[#85E3FF] border-[3px] border-black rounded-2xl p-5" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                        <h2 className="text-lg font-display font-black uppercase mb-4 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            Skills 🎯
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => {
                                const colors = ['bg-[#FF6B6B]', 'bg-[#FFD93D]', 'bg-[#A8E6CF]', 'bg-[#C9B1FF]', 'bg-[#FFB5E8]'];
                                const colorIndex = skill.name.length % colors.length;
                                return (
                                    <div
                                        key={skill.id}
                                        className={`${colors[colorIndex]} border-2 border-black rounded-full px-3 py-1 text-[10px] font-black uppercase`}
                                        style={{ boxShadow: '2px 2px 0px 0px #000' }}
                                    >
                                        {skill.name}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="bg-[#FFFFD1] border-[3px] border-black rounded-2xl p-5" style={{ boxShadow: '5px 5px 0px 0px #000' }}>
                        <h2 className="text-lg font-display font-black uppercase mb-4 bg-white border-2 border-black rounded-lg inline-block px-3 py-1" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                            Education 🎓
                        </h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="bg-white border-2 border-black rounded-xl p-3" style={{ boxShadow: '2px 2px 0px 0px #000' }}>
                                    <h3 className="text-xs font-black uppercase leading-tight mb-1">{edu.degree}</h3>
                                    <p className="text-[10px] font-bold text-[#FF6B6B]">{edu.school}</p>
                                    <p className="text-[10px] font-bold opacity-50 mt-1">
                                        {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="border-[3px] border-black mb-6">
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
                <div className="border-[3px] border-black mb-6">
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
                        <div key={idx} className="border-[3px] border-black mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="border-[3px] border-black mb-6">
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
                <div className="border-[3px] border-black mb-6">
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
                <div className="border-[3px] border-black mb-6">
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
                <div className="border-[3px] border-black mb-6">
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
