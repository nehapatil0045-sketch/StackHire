import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const GradientTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    return (
        <div className="bg-white text-gray-800 min-h-[1123px] font-sans">
            {/* Header with gradient */}
            <header
                className="p-10 text-white relative overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #0F2027 0%, #203A43 40%, #2C5364 100%)',
                }}
            >
                <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
                <h1 className="text-5xl font-display font-black tracking-tight leading-none mb-2">
                    {personalInfo.fullName}
                </h1>
                {personalInfo.jobTitle && (
                    <p className="text-xl font-light tracking-wide text-white/70 mb-6">
                        {personalInfo.jobTitle}
                    </p>
                )}
                <div className="flex flex-wrap gap-4 text-sm">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2 text-white/80">
                            <Mail size={14} />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2 text-white/80">
                            <Phone size={14} />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2 text-white/80">
                            <MapPin size={14} />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-2 text-white/80">
                            <Globe size={14} />
                            <span>{personalInfo.website}</span>
                        </div>
                    )}
                </div>
            </header>

            <div className="p-10">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="mb-8 pb-8 border-b border-gray-200">
                        <p className="text-sm leading-relaxed text-gray-600 italic">
                            "{personalInfo.summary}"
                        </p>
                    </section>
                )}

                <div className="grid grid-cols-3 gap-10">
                    {/* Main Column */}
                    <div className="col-span-2 space-y-8">
                        {/* Experience */}
                        {experiences.length > 0 && (
                            <section>
                                <h2 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                                    <span
                                        className="w-8 h-[3px]"
                                        style={{ background: 'linear-gradient(90deg, #0F2027, #2C5364)' }}
                                    />
                                    Experience
                                </h2>
                                <div className="space-y-6">
                                    {experiences.map((exp) => (
                                        <div key={exp.id} className="relative pl-5 border-l-2 border-gray-200">
                                            <div
                                                className="absolute left-[-5px] top-1 w-2 h-2 rounded-full"
                                                style={{ background: 'linear-gradient(135deg, #0F2027, #2C5364)' }}
                                            />
                                            <div className="flex justify-between items-start mb-1">
                                                <div>
                                                    <h3 className="text-base font-bold leading-tight text-gray-900">{exp.position}</h3>
                                                    <p className="text-xs font-medium" style={{ color: '#2C5364' }}>{exp.company}</p>
                                                </div>
                                                <span className="text-[10px] font-medium text-gray-400 whitespace-nowrap">
                                                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                                </span>
                                            </div>
                                            <p className="text-xs leading-relaxed text-gray-600 mt-2 whitespace-pre-wrap">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Projects */}
                        {projects.length > 0 && (
                            <section>
                                <h2 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                                    <span
                                        className="w-8 h-[3px]"
                                        style={{ background: 'linear-gradient(90deg, #0F2027, #2C5364)' }}
                                    />
                                    Projects
                                </h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {projects.map((proj) => (
                                        <div
                                            key={proj.id}
                                            className="p-4 rounded-lg border border-gray-100"
                                            style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #fff 100%)' }}
                                        >
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="text-sm font-bold text-gray-900">{proj.name}</h3>
                                                {proj.link && (
                                                    <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: '#2C5364' }}>
                                                        <ExternalLink size={14} />
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-[11px] leading-relaxed text-gray-600">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Custom Sections */}
                        {(customSections || []).map((section) => (
                            <section key={section.id}>
                                <h2 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                                    <span
                                        className="w-8 h-[3px]"
                                        style={{ background: 'linear-gradient(90deg, #0F2027, #2C5364)' }}
                                    />
                                    {section.title}
                                </h2>
                                <p className="text-sm leading-relaxed text-gray-600 whitespace-pre-wrap">{section.content}</p>
                            </section>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Skills */}
                        <section>
                            <h2 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                                <span
                                    className="w-8 h-[3px]"
                                    style={{ background: 'linear-gradient(90deg, #0F2027, #2C5364)' }}
                                />
                                Skills
                            </h2>
                            <div className="space-y-3">
                                {skills.map((skill) => (
                                    <div key={skill.id}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-xs font-medium text-gray-700">{skill.name}</span>
                                            <span className="text-[10px] text-gray-400">{skill.level}/5</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full"
                                                style={{
                                                    width: `${(skill.level / 5) * 100}%`,
                                                    background: 'linear-gradient(90deg, #0F2027, #2C5364)',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education */}
                        <section>
                            <h2 className="text-xs font-display font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                                <span
                                    className="w-8 h-[3px]"
                                    style={{ background: 'linear-gradient(90deg, #0F2027, #2C5364)' }}
                                />
                                Education
                            </h2>
                            <div className="space-y-5">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <h3 className="text-xs font-bold text-gray-900 leading-tight mb-1">{edu.degree}</h3>
                                        <p className="text-[10px] font-medium" style={{ color: '#2C5364' }}>{edu.school}</p>
                                        <p className="text-[10px] text-gray-400 mt-1">
                                            {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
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
