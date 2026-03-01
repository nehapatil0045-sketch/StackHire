import React from 'react';
import { ResumeData } from '../../../types/resume';

export const CompactTemplate = ({ data }: { data: ResumeData }) => {
  const { personalInfo, experiences, education, skills, projects, customSections, volunteer, interests, certifications, awards } = data;

  return (
    <div className="bg-white text-black p-6 font-sans min-h-[1123px] border-4 border-black text-[13px]">
      {/* Header */}
      <header className="flex justify-between items-end border-b-4 border-black pb-4 mb-6">
        <div>
          <h1 className="text-4xl font-display font-black uppercase tracking-tighter leading-none">
            {personalInfo.fullName}
          </h1>
          <p className="text-sm font-bold uppercase text-brutal-blue mt-1">
            {personalInfo.jobTitle}
          </p>
        </div>
        <div className="text-right font-bold uppercase text-[10px] space-y-0.5">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.location}</p>
        </div>
      </header>

      <div className="space-y-6">
        {/* Summary */}
        <section>
          <h2 className="text-sm font-display font-black uppercase bg-brutal-yellow px-1 border-b-2 border-black mb-2 inline-block">
            Summary
          </h2>
          <p className="leading-snug font-medium">
            {personalInfo.summary}
          </p>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-sm font-display font-black uppercase bg-brutal-blue text-white px-1 border-b-2 border-black mb-3 inline-block">
            Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-black uppercase">
                  <h3>{exp.position} @ {exp.company}</h3>
                  <span className="text-[10px] opacity-60">
                    {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="leading-snug mt-1 opacity-90">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-8">
          {/* Left Column: Education & Projects */}
          <div className="space-y-6">
            <section>
              <h2 className="text-sm font-display font-black uppercase bg-brutal-green px-1 border-b-2 border-black mb-3 inline-block">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-black uppercase">{edu.degree}</p>
                    <p className="text-[11px] font-bold uppercase text-brutal-blue">{edu.school}</p>
                    <p className="text-[10px] opacity-50 uppercase font-bold">{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>

            {projects.length > 0 && (
              <section>
                <h2 className="text-sm font-display font-black uppercase bg-brutal-red text-white px-1 border-b-2 border-black mb-3 inline-block">
                  Projects
                </h2>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <p className="font-black uppercase">{proj.name}</p>
                      <p className="text-[11px] leading-tight opacity-80">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Skills */}
          <section>
            <h2 className="text-sm font-display font-black uppercase bg-brutal-black text-white px-1 border-b-2 border-black mb-3 inline-block">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <div key={skill.id} className="px-2 py-0.5 border-2 border-black font-bold uppercase text-[10px] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  {skill.name}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Custom Sections */}
        {(customSections || []).map((section) => (
          <section key={section.id}>
            <h2 className="text-sm font-display font-black uppercase bg-brutal-white px-1 border-b-2 border-black mb-2 inline-block">
              {section.title}
            </h2>
            <p className="leading-snug whitespace-pre-wrap">
              {section.content}
            </p>
          </section>
        ))}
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
