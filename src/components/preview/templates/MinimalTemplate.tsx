import React from 'react';
import { ResumeData } from '../../../types/resume';

export const MinimalTemplate = ({ data }: { data: ResumeData }) => {
  const { personalInfo, experiences, education, skills, customSections, projects, volunteer, interests, certifications, awards } = data;

  return (
    <div className="bg-white text-black p-12 font-sans min-h-[1123px] border-4 border-black">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-display font-black uppercase mb-4 tracking-tighter">
            {personalInfo.fullName}
          </h1>
          <p className="text-xl font-bold uppercase tracking-widest text-brutal-blue mb-6">
            {personalInfo.jobTitle}
          </p>
          <div className="flex justify-center gap-6 text-sm font-bold uppercase">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
          </div>
        </header>

        <div className="space-y-16">
          <section>
            <h2 className="text-xl font-display font-black uppercase border-b-4 border-black pb-2 mb-6">
              About
            </h2>
            <p className="text-sm leading-relaxed font-medium">
              {personalInfo.summary}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-black uppercase border-b-4 border-black pb-2 mb-6">
              Experience
            </h2>
            <div className="space-y-10">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-lg font-black uppercase">{exp.position}</h3>
                    <span className="text-xs font-bold uppercase opacity-60">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-sm font-bold uppercase text-brutal-blue mb-4">{exp.company}</p>
                  <p className="text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-12">
            <section>
              <h2 className="text-xl font-display font-black uppercase border-b-4 border-black pb-2 mb-6">
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-sm font-black uppercase mb-1">{edu.degree}</h3>
                    <p className="text-xs font-bold text-brutal-blue uppercase">{edu.school}</p>
                    <p className="text-[10px] font-bold uppercase opacity-50 mt-1">
                      {edu.startDate} — {edu.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-display font-black uppercase border-b-4 border-black pb-2 mb-6">
                Skills
              </h2>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex justify-between items-center text-xs font-bold uppercase">
                    <span>{skill.name}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 border border-black ${
                            i <= skill.level ? 'bg-black' : 'bg-transparent'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Custom Sections */}
          {(customSections || []).map((section) => (
            <section key={section.id}>
              <h2 className="text-xl font-display font-black uppercase border-b-4 border-black pb-2 mb-6">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {section.content}
              </p>
            </section>
          ))}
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
            {projects && projects.length > 0 && !false && (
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
