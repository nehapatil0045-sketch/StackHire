import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const ExecutivePlusTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans p-10 min-h-[1123px]">
            {/* Header */}
            <header className="mb-10 pb-8 border-b border-white/20">
                <div className="flex items-center gap-6">
                    {personalInfo.photoUrl && (
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-amber-500 flex-shrink-0">
                            <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-1">
                            {personalInfo.fullName || 'Your Name'}
                        </h1>
                        <p className="text-lg text-amber-400 font-medium">{personalInfo.jobTitle || 'Professional Title'}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-gray-300 mt-6">
                    {personalInfo.email && (
                        <span className="flex items-center gap-2">
                            <Mail size={14} className="text-amber-400" />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="flex items-center gap-2">
                            <Phone size={14} className="text-amber-400" />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.location && (
                        <span className="flex items-center gap-2">
                            <MapPin size={14} className="text-amber-400" />
                            {personalInfo.location}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="flex items-center gap-2">
                            <Globe size={14} className="text-amber-400" />
                            {personalInfo.website}
                        </span>
                    )}
                </div>

                {(personalInfo.socialLinks.linkedin || personalInfo.socialLinks.github) && (
                    <div className="flex gap-4 mt-3 text-sm text-gray-300">
                        {personalInfo.socialLinks.linkedin && (
                            <span className="flex items-center gap-2">
                                <Linkedin size={14} className="text-amber-400" />
                                {personalInfo.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}
                            </span>
                        )}
                        {personalInfo.socialLinks.github && (
                            <span className="flex items-center gap-2">
                                <Github size={14} className="text-amber-400" />
                                {personalInfo.socialLinks.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}
                            </span>
                        )}
                    </div>
                )}
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-1 h-6 bg-amber-500"></div>
                        <h2 className="text-lg font-semibold text-amber-400 uppercase tracking-wider">Professional Summary</h2>
                    </div>
                    <p className="text-gray-300 leading-relaxed ml-3">{personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-5">
                        <div className="w-1 h-6 bg-amber-500"></div>
                        <h2 className="text-lg font-semibold text-amber-400 uppercase tracking-wider">Experience</h2>
                    </div>
                    <div className="space-y-6 ml-3">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="border-l-2 border-white/10 pl-6 pb-2">
                                <div className="flex justify-between items-baseline mb-2">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{exp.position}</h3>
                                        <p className="text-amber-400">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                                    </div>
                                    <span className="text-sm text-gray-400 bg-white/10 px-3 py-1 rounded-full">
                                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </span>
                                </div>
                                {exp.employmentType && <p className="text-xs text-gray-400 mb-2">{exp.employmentType}</p>}
                                {exp.description && <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>}
                                {exp.highlights && exp.highlights.filter(Boolean).length > 0 && (
                                    <ul className="mt-2 text-gray-300 text-sm space-y-1">
                                        {exp.highlights.filter(Boolean).map((h, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-amber-400 mt-1">▸</span>
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-5">
                        <div className="w-1 h-6 bg-amber-500"></div>
                        <h2 className="text-lg font-semibold text-amber-400 uppercase tracking-wider">Key Projects</h2>
                    </div>
                    <div className="space-y-4 ml-3">
                        {projects.map((proj) => (
                            <div key={proj.id} className="bg-white/5 p-4 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-base font-semibold text-white">{proj.name}</h3>
                                    {proj.link && <a href={proj.link} className="text-sm text-amber-400 hover:underline">{proj.link.replace(/^https?:\/\//, '')}</a>}
                                </div>
                                {proj.role && <p className="text-sm text-gray-400 mb-1">{proj.role}</p>}
                                {proj.description && <p className="text-gray-300 text-sm">{proj.description}</p>}
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex gap-2 mt-3 flex-wrap">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-amber-500/20 text-amber-400 rounded">{tech}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="grid grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="col-span-2 space-y-10">
                    {/* Education */}
                    {education.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-5">
                                <div className="w-1 h-6 bg-amber-500"></div>
                                <h2 className="text-lg font-semibold text-amber-400 uppercase tracking-wider">Education</h2>
                            </div>
                            <div className="space-y-4 ml-3">
                                {education.map((edu) => (
                                    <div key={edu.id} className="border-l-2 border-white/10 pl-4">
                                        <h3 className="font-semibold text-white">{edu.degree}</h3>
                                        <p className="text-amber-400 text-sm">{edu.school}{edu.location && ` · ${edu.location}`}</p>
                                        <p className="text-sm text-gray-400">
                                            {formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}
                                            {edu.gpa && ` · GPA: ${edu.gpa}`}
                                        </p>
                                        {edu.fieldOfStudy && <p className="text-xs text-gray-400 mt-1">{edu.fieldOfStudy}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Volunteer */}
                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-5">
                                <div className="w-1 h-6 bg-amber-500"></div>
                                <h2 className="text-lg font-semibold text-amber-400 uppercase tracking-wider">Volunteer Work</h2>
                            </div>
                            <div className="space-y-3 ml-3">
                                {volunteer.map((vol) => (
                                    <div key={vol.id}>
                                        <h3 className="font-semibold text-white">{vol.role}</h3>
                                        <p className="text-amber-400 text-sm">{vol.organization}</p>
                                        <p className="text-sm text-gray-400">{formatDate(vol.startDate)} – {vol.current ? 'Present' : formatDate(vol.endDate)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Skills */}
                    {skills.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-1 h-5 bg-amber-500"></div>
                                <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Skills</h2>
                            </div>
                            <div className="flex flex-wrap gap-2 ml-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-sm px-3 py-1.5 bg-white/10 text-white rounded-full">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {languages && languages.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-1 h-5 bg-amber-500"></div>
                                <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Languages</h2>
                            </div>
                            <div className="space-y-2 ml-2">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex justify-between text-sm">
                                        <span className="text-white">{lang.name}</span>
                                        <span className="text-amber-400 capitalize">{lang.proficiency}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {certifications && certifications.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-1 h-5 bg-amber-500"></div>
                                <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Certifications</h2>
                            </div>
                            <div className="space-y-3 ml-2">
                                {certifications.map((cert) => (
                                    <div key={cert.id}>
                                        <p className="text-sm font-medium text-white">{cert.name}</p>
                                        <p className="text-xs text-amber-400">{cert.issuer} · {formatDate(cert.date)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Interests */}
                    {interests && interests.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-1 h-5 bg-amber-500"></div>
                                <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Interests</h2>
                            </div>
                            <div className="flex flex-wrap gap-2 ml-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-sm px-3 py-1.5 bg-white/10 text-white rounded-full">
                                        {interest.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-6">
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    
                    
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

            {volunteer && volunteer.length > 0 && !true && (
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
            
            {certifications && certifications.length > 0 && !true && (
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

            {interests && interests.length > 0 && !true && (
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
