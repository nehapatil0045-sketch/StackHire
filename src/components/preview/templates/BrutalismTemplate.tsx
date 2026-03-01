import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const BrutalismTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-white text-black min-h-[1123px]" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
            {/* Header - Raw brutalist style */}
            <header className="bg-black text-white p-8">
                <h1 className="text-5xl font-black uppercase tracking-[-0.05em] leading-none mb-2" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                    {personalInfo.fullName}
                </h1>
                {personalInfo.jobTitle && (
                    <p className="text-lg uppercase tracking-[0.3em] text-yellow-300 font-bold mb-6">
                        {personalInfo.jobTitle}
                    </p>
                )}
                <div className="grid grid-cols-2 gap-2 text-xs uppercase tracking-wider">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-2">
                            <Mail size={12} className="text-yellow-300" />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-2">
                            <Phone size={12} className="text-yellow-300" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-2">
                            <MapPin size={12} className="text-yellow-300" />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-2">
                            <Globe size={12} className="text-yellow-300" />
                            <span>{personalInfo.website}</span>
                        </div>
                    )}
                </div>
            </header>

            <div className="p-8 space-y-0">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="border-b-4 border-black pb-6 mb-6">
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-3 bg-yellow-300 text-black inline-block px-2 py-1">
              // ABOUT
                        </h2>
                        <p className="text-sm leading-relaxed">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {experiences.length > 0 && (
                    <section className="border-b-4 border-black pb-6 mb-6">
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-4 bg-red-500 text-white inline-block px-2 py-1">
              // EXPERIENCE
                        </h2>
                        <div className="space-y-6">
                            {experiences.map((exp, index) => (
                                <div key={exp.id} className="relative">
                                    <div className="flex items-start gap-4">
                                        <div className="text-4xl font-black text-black/10 leading-none" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-base font-black uppercase leading-tight">{exp.position}</h3>
                                                    <p className="text-xs font-bold uppercase text-red-600">{exp.company} {exp.location && `/ ${exp.location}`}</p>
                                                </div>
                                                <span className="text-[10px] font-bold uppercase bg-black text-white px-2 py-1 whitespace-nowrap">
                                                    {exp.startDate} → {exp.current ? 'NOW' : exp.endDate}
                                                </span>
                                            </div>
                                            <p className="text-xs leading-relaxed mt-2 whitespace-pre-wrap">{exp.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Two Column Layout */}
                <div className="grid grid-cols-2 gap-8">
                    {/* Education */}
                    <section className="border-r-4 border-black pr-6">
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-4 bg-blue-600 text-white inline-block px-2 py-1">
              // EDUCATION
                        </h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="border-l-4 border-black pl-3">
                                    <h3 className="text-xs font-black uppercase leading-tight">{edu.degree}</h3>
                                    <p className="text-[10px] font-bold uppercase text-blue-600">{edu.school}</p>
                                    <p className="text-[10px] uppercase opacity-50 font-bold">
                                        {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section>
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-4 bg-green-600 text-white inline-block px-2 py-1">
              // SKILLS
                        </h2>
                        <div className="space-y-2">
                            {skills.map((skill) => (
                                <div key={skill.id} className="flex items-center gap-2">
                                    <span className="text-xs font-bold uppercase flex-1">{skill.name}</span>
                                    <div className="flex gap-[2px]">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <div
                                                key={i}
                                                className={`w-4 h-2 ${i <= skill.level ? 'bg-black' : 'bg-black/10'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Projects */}
                {projects.length > 0 && (
                    <section className="border-t-4 border-black pt-6 mt-6">
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-4 bg-purple-600 text-white inline-block px-2 py-1">
              // PROJECTS
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj) => (
                                <div key={proj.id} className="border-2 border-black p-3">
                                    <div className="flex justify-between items-center mb-1">
                                        <h3 className="text-xs font-black uppercase">{proj.name}</h3>
                                        {proj.link && (
                                            <a href={proj.link} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={12} />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-[10px] leading-relaxed">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Custom Sections */}
                {(customSections || []).map((section) => (
                    <section key={section.id} className="border-t-4 border-black pt-6 mt-6">
                        <h2 className="text-xs uppercase tracking-[0.5em] font-bold mb-3 bg-gray-800 text-white inline-block px-2 py-1">
              // {section.title}
                        </h2>
                        <p className="text-xs leading-relaxed whitespace-pre-wrap">{section.content}</p>
                    </section>
                ))}
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="border-b-4 border-black pb-6 mb-6">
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
                <div className="border-b-4 border-black pb-6 mb-6">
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
                        <div key={idx} className="border-b-4 border-black pb-6 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !false && (
                <div className="border-b-4 border-black pb-6 mb-6">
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
                <div className="border-b-4 border-black pb-6 mb-6">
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
                <div className="border-b-4 border-black pb-6 mb-6">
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
                <div className="border-b-4 border-black pb-6 mb-6">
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
