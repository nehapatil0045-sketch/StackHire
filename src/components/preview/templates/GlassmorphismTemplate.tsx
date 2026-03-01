import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const GlassmorphismTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

    const glassCard = {
        background: 'rgba(255, 255, 255, 0.25)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '16px',
    } as React.CSSProperties;

    const glassCardStrong = {
        background: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        borderRadius: '16px',
    } as React.CSSProperties;

    return (
        <div
            className="min-h-[1123px] p-8 font-sans text-white relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
            }}
        >
            {/* Decorative blurred circles */}
            <div className="absolute top-[-100px] right-[-50px] w-[300px] h-[300px] rounded-full opacity-30" style={{ background: 'rgba(255, 255, 255, 0.2)', filter: 'blur(60px)' }} />
            <div className="absolute bottom-[-80px] left-[-60px] w-[250px] h-[250px] rounded-full opacity-30" style={{ background: 'rgba(255, 255, 255, 0.2)', filter: 'blur(60px)' }} />
            <div className="absolute top-[40%] left-[30%] w-[200px] h-[200px] rounded-full opacity-20" style={{ background: 'rgba(255, 255, 255, 0.15)', filter: 'blur(50px)' }} />

            <div className="relative z-10">
                {/* Header */}
                <header className="p-8 mb-6" style={glassCardStrong}>
                    <h1 className="text-5xl font-display font-black uppercase tracking-tighter leading-none mb-2 drop-shadow-lg">
                        {personalInfo.fullName}
                    </h1>
                    {personalInfo.jobTitle && (
                        <p className="text-lg font-semibold text-white/80 mb-5 tracking-wide">
                            {personalInfo.jobTitle}
                        </p>
                    )}
                    <div className="flex flex-wrap gap-3">
                        {personalInfo.email && (
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                                <Mail size={12} />
                                {personalInfo.email}
                            </div>
                        )}
                        {personalInfo.phone && (
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                                <Phone size={12} />
                                {personalInfo.phone}
                            </div>
                        )}
                        {personalInfo.location && (
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                                <MapPin size={12} />
                                {personalInfo.location}
                            </div>
                        )}
                        {personalInfo.website && (
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                                <Globe size={12} />
                                {personalInfo.website}
                            </div>
                        )}
                    </div>
                </header>

                {/* Summary */}
                {personalInfo.summary && (
                    <section className="p-6 mb-6" style={glassCard}>
                        <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-3 text-white/90">
                            Professional Summary
                        </h2>
                        <p className="text-sm leading-relaxed text-white/85">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                <div className="grid grid-cols-3 gap-6">
                    {/* Main Column */}
                    <div className="col-span-2 space-y-6">
                        {/* Experience */}
                        {experiences.length > 0 && (
                            <section className="p-6" style={glassCard}>
                                <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-5 text-white/90">
                                    Work Experience
                                </h2>
                                <div className="space-y-5">
                                    {experiences.map((exp) => (
                                        <div key={exp.id} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="text-base font-bold leading-tight">{exp.position}</h3>
                                                    <p className="text-xs font-medium text-white/70">{exp.company}</p>
                                                </div>
                                                <span className="text-[10px] font-medium px-3 py-1 rounded-full whitespace-nowrap" style={{ background: 'rgba(255,255,255,0.2)' }}>
                                                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                                                </span>
                                            </div>
                                            <p className="text-xs leading-relaxed text-white/80 whitespace-pre-wrap">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Projects */}
                        {projects.length > 0 && (
                            <section className="p-6" style={glassCard}>
                                <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-5 text-white/90">
                                    Projects
                                </h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {projects.map((proj) => (
                                        <div key={proj.id} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="text-sm font-bold">{proj.name}</h3>
                                                {proj.link && (
                                                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">
                                                        <ExternalLink size={14} />
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-[11px] leading-relaxed text-white/75">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Custom Sections */}
                        {(customSections || []).map((section) => (
                            <section key={section.id} className="p-6" style={glassCard}>
                                <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-3 text-white/90">
                                    {section.title}
                                </h2>
                                <p className="text-sm leading-relaxed text-white/80 whitespace-pre-wrap">{section.content}</p>
                            </section>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Skills */}
                        <section className="p-5" style={glassCard}>
                            <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-4 text-white/90">
                                Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <div
                                        key={skill.id}
                                        className="px-3 py-1 rounded-full text-[10px] font-bold"
                                        style={{
                                            background: `rgba(255,255,255,${0.1 + skill.level * 0.06})`,
                                            border: '1px solid rgba(255,255,255,0.3)',
                                        }}
                                    >
                                        {skill.name}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education */}
                        <section className="p-5" style={glassCard}>
                            <h2 className="text-sm font-display font-bold uppercase tracking-widest mb-4 text-white/90">
                                Education
                            </h2>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                                        <h3 className="text-xs font-bold leading-tight mb-1">{edu.degree}</h3>
                                        <p className="text-[10px] font-medium text-white/70">{edu.school}</p>
                                        <p className="text-[10px] text-white/50 mt-1">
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
