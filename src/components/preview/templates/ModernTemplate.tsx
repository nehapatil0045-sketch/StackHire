import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Linkedin, Github, Twitter, Instagram, Award, Trophy, Languages, Heart, Users } from 'lucide-react';

export const ModernTemplate = ({ data }: { data: ResumeData }) => {
  const { personalInfo, experiences, education, skills, projects, customSections, languages, certifications, awards, interests, volunteer } = data;

  return (
    <div className="bg-white text-black p-8 font-sans min-h-[1123px] border-4 border-black">
      {/* Header */}
      <header className="border-b-8 border-black pb-8 mb-8">
        <div className="flex gap-6 items-start">
          {personalInfo.photoUrl && (
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName}
              className="w-24 h-24 object-cover border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            />
          )}
          <div className="flex-1">
            <h1 className="text-6xl font-display font-black uppercase tracking-tighter leading-none mb-2">
              {personalInfo.fullName}
            </h1>
            {personalInfo.jobTitle && (
              <p className="text-2xl font-bold uppercase tracking-wider text-brutal-blue mb-4">
                {personalInfo.jobTitle}
              </p>
            )}
            <div className="flex flex-wrap gap-6 text-sm font-bold uppercase tracking-wider">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-yellow border-2 border-black">
                    <Mail size={14} />
                  </div>
                  {personalInfo.email}
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-blue border-2 border-black">
                    <Phone size={14} />
                  </div>
                  {personalInfo.phone}
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-green border-2 border-black">
                    <MapPin size={14} />
                  </div>
                  {personalInfo.location}
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-red border-2 border-black">
                    <Globe size={14} />
                  </div>
                  {personalInfo.website}
                </div>
              )}
              {personalInfo.linkedin && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-blue border-2 border-black">
                    <Linkedin size={14} />
                  </div>
                  {personalInfo.linkedin}
                </div>
              )}
              {personalInfo.socialLinks?.github && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-gray-800 border-2 border-black text-white">
                    <Github size={14} />
                  </div>
                  {personalInfo.socialLinks.github}
                </div>
              )}
              {personalInfo.socialLinks?.twitter && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-blue border-2 border-black">
                    <Twitter size={14} />
                  </div>
                  {personalInfo.socialLinks.twitter}
                </div>
              )}
              {personalInfo.socialLinks?.instagram && (
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-brutal-red border-2 border-black">
                    <Instagram size={14} />
                  </div>
                  {personalInfo.socialLinks.instagram}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Column */}
        <div className="col-span-8 space-y-10">
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-4 bg-brutal-yellow inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed font-medium">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          <section>
            <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-blue text-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Work Experience
            </h2>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l-4 border-black">
                  <div className="absolute -left-[10px] top-0 w-4 h-4 bg-black rotate-45" />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-black uppercase leading-none">{exp.position}</h3>
                      <p className="text-sm font-bold text-brutal-blue uppercase">{exp.company}</p>
                    </div>
                    <p className="text-xs font-black uppercase bg-black text-white px-2 py-1">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-red text-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Key Projects
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-black uppercase">{proj.name}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-brutal-blue">
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    {proj.role && <p className="text-xs font-bold text-gray-600 uppercase mb-1">{proj.role}</p>}
                    {(proj.startDate || proj.endDate) && (
                      <p className="text-xs font-bold text-gray-500 uppercase mb-2">
                        {proj.startDate} — {proj.endDate || 'Present'}
                      </p>
                    )}
                    <p className="text-xs leading-relaxed">{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {proj.technologies.map((tech, i) => (
                          <span key={i} className="px-2 py-0.5 bg-gray-100 border border-black text-xs font-bold uppercase">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {(customSections || []).map((section) => (
            <section key={section.id}>
              <h2 className="text-2xl font-display font-black uppercase mb-4 bg-brutal-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        {/* Sidebar */}
        <div className="col-span-4 space-y-10">
          {/* Skills */}
          <section>
            <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-green inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="px-3 py-1 bg-white border-2 border-black font-bold uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {skill.name}
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-yellow inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-sm font-black uppercase leading-tight mb-1">{edu.degree}</h3>
                  {edu.fieldOfStudy && <p className="text-xs font-bold text-gray-600 uppercase mb-1">{edu.fieldOfStudy}</p>}
                  <p className="text-xs font-bold text-brutal-blue uppercase mb-2">{edu.school}</p>
                  <p className="text-[10px] font-black uppercase opacity-50">
                    {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                  </p>
                  {edu.gpa && <p className="text-xs font-bold mt-1">GPA: {edu.gpa}</p>}
                  {edu.description && <p className="text-xs mt-1">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          {languages && languages.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-blue text-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Languages
              </h2>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center">
                    <span className="font-bold uppercase text-sm">{lang.name}</span>
                    <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-green inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Certifications
              </h2>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border-2 border-black p-3">
                    <h3 className="font-black uppercase text-sm">{cert.name}</h3>
                    <p className="text-xs font-bold text-brutal-blue uppercase">{cert.issuer}</p>
                    <p className="text-[10px] font-black uppercase opacity-50">{cert.date}</p>
                    {cert.credentialId && <p className="text-xs mt-1">ID: {cert.credentialId}</p>}
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-xs text-brutal-blue underline">
                        View Certificate
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Awards */}
          {awards && awards.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-red text-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Awards
              </h2>
              <div className="space-y-4">
                {awards.map((award) => (
                  <div key={award.id} className="border-2 border-black p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Trophy size={14} className="text-brutal-yellow" />
                      <h3 className="font-black uppercase text-sm">{award.title}</h3>
                    </div>
                    <p className="text-xs font-bold text-brutal-blue uppercase">{award.issuer}</p>
                    <p className="text-[10px] font-black uppercase opacity-50">{award.date}</p>
                    {award.description && <p className="text-xs mt-1">{award.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Interests */}
          {interests && interests.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <div key={interest.id} className="px-3 py-1 bg-brutal-yellow border-2 border-black font-bold uppercase text-xs">
                    {interest.name}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Volunteer */}
          {volunteer && volunteer.length > 0 && (
            <section>
              <h2 className="text-2xl font-display font-black uppercase mb-6 bg-brutal-green text-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                Volunteer
              </h2>
              <div className="space-y-4">
                {volunteer.map((vol) => (
                  <div key={vol.id} className="border-2 border-black p-3">
                    <h3 className="font-black uppercase text-sm">{vol.role}</h3>
                    <p className="text-xs font-bold text-brutal-blue uppercase">{vol.organization}</p>
                    <p className="text-[10px] font-black uppercase opacity-50">
                      {vol.startDate} — {vol.current ? 'Present' : vol.endDate}
                    </p>
                    {vol.location && <p className="text-xs mt-1">{vol.location}</p>}
                    {vol.description && <p className="text-xs mt-1">{vol.description}</p>}
                  </div>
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
            
            {awards && awards.length > 0 && !true && (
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
