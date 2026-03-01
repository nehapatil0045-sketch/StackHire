import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const CreativeModernTemplate = ({ data }: { data: ResumeData }) => {
    const { personalInfo, experiences, education, skills, projects, languages, certifications, interests, volunteer, customSections, awards } = data;

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month] = date.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(month) - 1]} ${year}`;
    };

    return (
        <div className="bg-white text-gray-800 font-sans p-8 min-h-[1123px]">
            {/* Header with colorful accent */}
            <header className="mb-8 relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"></div>
                <div className="pt-6 flex items-center gap-6">
                    {personalInfo.photoUrl && (
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg">
                            <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                            {personalInfo.fullName || 'Your Name'}
                        </h1>
                        <p className="text-lg text-gray-500 font-medium">{personalInfo.jobTitle || 'Professional Title'}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-5 mt-6">
                    {personalInfo.email && (
                        <span className="flex items-center gap-2 text-sm bg-purple-50 px-3 py-1.5 rounded-full text-purple-700">
                            <Mail size={14} />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="flex items-center gap-2 text-sm bg-pink-50 px-3 py-1.5 rounded-full text-pink-700">
                            <Phone size={14} />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.location && (
                        <span className="flex items-center gap-2 text-sm bg-indigo-50 px-3 py-1.5 rounded-full text-indigo-700">
                            <MapPin size={14} />
                            {personalInfo.location}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="flex items-center gap-2 text-sm bg-blue-50 px-3 py-1.5 rounded-full text-blue-700">
                            <Globe size={14} />
                            {personalInfo.website}
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                        <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                        About Me
                    </h2>
                    <p className="text-gray-600 leading-relaxed">{personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {experiences.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                        <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                        Work Experience
                    </h2>
                    <div className="space-y-5">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="relative pl-6">
                                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">{exp.position}</h3>
                                        <p className="text-purple-600 font-medium">{exp.company}</p>
                                    </div>
                                    <span className="text-xs font-medium bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full">
                                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </span>
                                </div>
                                {exp.location && <p className="text-xs text-gray-400 mb-2">{exp.location}</p>}
                                {exp.description && <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>}
                                {exp.highlights && exp.highlights.filter(Boolean).length > 0 && (
                                    <ul className="mt-2 text-gray-600 text-sm space-y-1">
                                        {exp.highlights.filter(Boolean).map((h, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-purple-500 mt-0.5">✦</span>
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
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                        <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                        Projects
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        {projects.map((proj) => (
                            <div key={proj.id} className="bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-xl">
                                <h3 className="font-bold text-gray-800 mb-1">{proj.name}</h3>
                                {proj.role && <p className="text-xs text-purple-600 mb-2">{proj.role}</p>}
                                {proj.description && <p className="text-sm text-gray-600 mb-2">{proj.description}</p>}
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex gap-1 flex-wrap">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-2 py-0.5 bg-white text-purple-600 rounded-full border border-purple-200">{tech}</span>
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
                <div className="col-span-2 space-y-8">
                    {/* Education */}
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Education
                            </h2>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id} className="border-l-2 border-purple-200 pl-4">
                                        <h3 className="font-bold text-gray-800">{edu.degree}</h3>
                                        <p className="text-purple-600 text-sm">{edu.school}</p>
                                        <p className="text-xs text-gray-400">
                                            {formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}
                                            {edu.gpa && ` · ${edu.gpa}`}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Volunteer */}
                    {volunteer && volunteer.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Volunteer
                            </h2>
                            <div className="space-y-3">
                                {volunteer.map((vol) => (
                                    <div key={vol.id}>
                                        <h3 className="font-bold text-gray-800">{vol.role}</h3>
                                        <p className="text-purple-600 text-sm">{vol.organization}</p>
                                        <p className="text-xs text-gray-400">{formatDate(vol.startDate)} – {vol.current ? 'Present' : formatDate(vol.endDate)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Skills */}
                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="text-sm px-3 py-1.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {languages && languages.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Languages
                            </h2>
                            <div className="space-y-2">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex items-center justify-between">
                                        <span className="text-gray-700">{lang.name}</span>
                                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full capitalize">{lang.proficiency}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {certifications && certifications.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Certifications
                            </h2>
                            <div className="space-y-2">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="bg-pink-50 p-2 rounded-lg">
                                        <p className="text-sm font-medium text-gray-800">{cert.name}</p>
                                        <p className="text-xs text-purple-600">{cert.issuer}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Interests */}
                    {interests && interests.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                <span className="w-8 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"></span>
                                Interests
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <span key={interest.id} className="text-sm px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full">
                                        {interest.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        
            
            {/* INJECTED PERSONAL INFO */}
            <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                        <div key={idx} className="mb-8 mb-6">
                            <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                        </div>
                    ))}
                </>
            )}

            {volunteer && volunteer.length > 0 && !true && (
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
                <div className="mb-8 mb-6">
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
