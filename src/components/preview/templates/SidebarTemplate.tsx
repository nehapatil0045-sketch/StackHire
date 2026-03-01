import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export const SidebarTemplate = ({ data }: { data: ResumeData }) => {
  const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

  return (
    <div className="bg-white text-black font-sans min-h-[1123px] border-4 border-black flex">
      {/* Sidebar */}
      <aside className="w-1/3 bg-brutal-black text-white p-8 space-y-10 border-r-4 border-black">
        <div className="space-y-4">
          <div className="w-24 h-24 bg-brutal-yellow border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] flex items-center justify-center text-brutal-black font-display font-black text-4xl">
            {personalInfo.fullName.charAt(0)}
          </div>
          <h1 className="text-3xl font-display font-black uppercase leading-none tracking-tighter">
            {personalInfo.fullName}
          </h1>
          <p className="text-sm font-bold uppercase text-brutal-yellow tracking-widest">
            {personalInfo.jobTitle}
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-black uppercase border-b-2 border-white pb-1">Contact</h2>
          <div className="space-y-3 text-xs font-bold uppercase tracking-wider">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-brutal-yellow" />
                <span className="truncate">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-brutal-blue" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-brutal-green" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-brutal-red" />
                <span className="truncate">{personalInfo.website}</span>
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-black uppercase border-b-2 border-white pb-1">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div key={skill.id} className="px-2 py-1 bg-white text-black border-2 border-black font-black uppercase text-[10px]">
                {skill.name}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-black uppercase border-b-2 border-white pb-1">Education</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <h3 className="text-xs font-black uppercase text-brutal-yellow">{edu.degree}</h3>
                <p className="text-[10px] font-bold uppercase opacity-80">{edu.school}</p>
                <p className="text-[9px] font-black uppercase opacity-50">
                  {edu.startDate} — {edu.endDate}
                </p>
              </div>
            ))}
          </div>
        </section>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 space-y-12">
        <section>
          <h2 className="text-2xl font-display font-black uppercase mb-4 inline-block px-2 bg-brutal-yellow border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            Profile
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            {personalInfo.summary}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-display font-black uppercase mb-6 inline-block px-2 bg-brutal-blue text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            Experience
          </h2>
          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-lg font-black uppercase">{exp.position}</h3>
                  <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-sm font-bold uppercase text-brutal-blue">{exp.company}</p>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {projects.length > 0 && (
          <section>
            <h2 className="text-2xl font-display font-black uppercase mb-6 inline-block px-2 bg-brutal-red text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              Projects
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="p-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="font-black uppercase mb-1">{proj.name}</h3>
                  <p className="text-xs leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {(customSections || []).map((section) => (
          <section key={section.id}>
            <h2 className="text-2xl font-display font-black uppercase mb-6 inline-block px-2 bg-brutal-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              {section.title}
            </h2>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {section.content}
            </p>
          </section>
        ))}
      </main>
    
            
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
