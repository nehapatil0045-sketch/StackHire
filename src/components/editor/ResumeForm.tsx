import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Label } from '../ui/Label';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, Trash2, GripVertical, User, Briefcase, GraduationCap, Code, FolderKanban, Layers, Globe, Award, Medal, Languages } from 'lucide-react';
import { cn } from '../../lib/utils';

export const ResumeForm = () => {
  const { currentResume, updateCurrentResume } = useResumeStore();

  if (!currentResume) return null;

  const updatePersonalInfo = (updates: any) => {
    updateCurrentResume({
      personalInfo: { ...currentResume.personalInfo, ...updates },
    });
  };

  const addExperience = () => {
    const newExp = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      employmentType: '',
      companyUrl: '',
      highlights: [],
    };
    updateCurrentResume({ experiences: [...currentResume.experiences, newExp] });
  };

  const removeExperience = (id: string) => {
    updateCurrentResume({
      experiences: currentResume.experiences.filter((exp) => exp.id !== id),
    });
  };

  const updateExperience = (id: string, updates: any) => {
    updateCurrentResume({
      experiences: currentResume.experiences.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    });
  };

  const addHighlight = (expId: string) => {
    const exp = currentResume.experiences.find(e => e.id === expId);
    if (exp) {
      const newHighlights = [...(exp.highlights || []), ''];
      updateExperience(expId, { highlights: newHighlights });
    }
  };

  const updateHighlight = (expId: string, index: number, value: string) => {
    const exp = currentResume.experiences.find(e => e.id === expId);
    if (exp) {
      const newHighlights = [...(exp.highlights || [])];
      newHighlights[index] = value;
      updateExperience(expId, { highlights: newHighlights });
    }
  };

  const removeHighlight = (expId: string, index: number) => {
    const exp = currentResume.experiences.find(e => e.id === expId);
    if (exp) {
      const newHighlights = (exp.highlights || []).filter((_, i) => i !== index);
      updateExperience(expId, { highlights: newHighlights });
    }
  };

  const addCustomSection = () => {
    const newSection = {
      id: crypto.randomUUID(),
      title: '',
      content: '',
    };
    updateCurrentResume({ customSections: [...(currentResume.customSections || []), newSection] });
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Personal Information */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-brutal-yellow border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <User size={24} />
          </div>
          <h2 className="text-2xl">Personal Information</h2>
        </div>

        <Card>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={currentResume.personalInfo.fullName}
                onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <Label>Job Title</Label>
              <Input
                value={currentResume.personalInfo.jobTitle}
                onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
                placeholder="Software Engineer"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={currentResume.personalInfo.email}
                onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                value={currentResume.personalInfo.phone}
                onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                placeholder="+1 234 567 890"
              />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input
                value={currentResume.personalInfo.location}
                onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                placeholder="New York, NY"
              />
            </div>
            <div className="space-y-2">
              <Label>Photo URL</Label>
              <Input
                value={currentResume.personalInfo.photoUrl}
                onChange={(e) => updatePersonalInfo({ photoUrl: e.target.value })}
                placeholder="https://example.com/photo.jpg"
              />
            </div>

            {/* Additional Personal Info */}
            <div className="space-y-2">
              <Label>Date of Birth</Label>
              <Input
                type="date"
                value={currentResume.personalInfo.dateOfBirth}
                onChange={(e) => updatePersonalInfo({ dateOfBirth: e.target.value })}
                placeholder=""
              />
            </div>
            <div className="space-y-2">
              <Label>Nationality</Label>
              <Input
                value={currentResume.personalInfo.nationality}
                onChange={(e) => updatePersonalInfo({ nationality: e.target.value })}
                placeholder="American"
              />
            </div>
            <div className="space-y-2">
              <Label>Visa Status</Label>
              <select
                value={currentResume.personalInfo.visaStatus}
                onChange={(e) => updatePersonalInfo({ visaStatus: e.target.value })}
                className="brutal-input w-full px-2 py-2"
              >
                <option value="">Select visa status</option>
                <option value="Citizen">Citizen</option>
                <option value="Permanent Resident">Permanent Resident</option>
                <option value="H1B">H1B</option>
                <option value="L1">L1</option>
                <option value="OPT">OPT</option>
                <option value="Work Permit">Work Permit</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Driver's License</Label>
              <Input
                value={currentResume.personalInfo.driverLicense}
                onChange={(e) => updatePersonalInfo({ driverLicense: e.target.value })}
                placeholder="Class C - California"
              />
            </div>
            <div className="space-y-2">
              <Label>Expected Salary</Label>
              <Input
                value={currentResume.personalInfo.expectedSalary}
                onChange={(e) => updatePersonalInfo({ expectedSalary: e.target.value })}
                placeholder="$120,000 - $150,000"
              />
            </div>
            <div className="space-y-2">
              <Label>Availability Date</Label>
              <Input
                type="date"
                value={currentResume.personalInfo.availabilityDate}
                onChange={(e) => updatePersonalInfo({ availabilityDate: e.target.value })}
                placeholder=""
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Summary</Label>
              <Textarea
                value={currentResume.personalInfo.summary}
                onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
                placeholder="Brief professional summary..."
              />
            </div>

            {/* Social Links */}
            <div className="space-y-2 md:col-span-2">
              <Label className="text-base font-bold">Social Links</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="space-y-1">
                  <Label className="text-xs">LinkedIn</Label>
                  <Input
                    value={currentResume.personalInfo.socialLinks.linkedin}
                    onChange={(e) => updatePersonalInfo({
                      socialLinks: { ...currentResume.personalInfo.socialLinks, linkedin: e.target.value }
                    })}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">GitHub</Label>
                  <Input
                    value={currentResume.personalInfo.socialLinks.github}
                    onChange={(e) => updatePersonalInfo({
                      socialLinks: { ...currentResume.personalInfo.socialLinks, github: e.target.value }
                    })}
                    placeholder="https://github.com/username"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Twitter</Label>
                  <Input
                    value={currentResume.personalInfo.socialLinks.twitter}
                    onChange={(e) => updatePersonalInfo({
                      socialLinks: { ...currentResume.personalInfo.socialLinks, twitter: e.target.value }
                    })}
                    placeholder="https://twitter.com/username"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Instagram</Label>
                  <Input
                    value={currentResume.personalInfo.socialLinks.instagram}
                    onChange={(e) => updatePersonalInfo({
                      socialLinks: { ...currentResume.personalInfo.socialLinks, instagram: e.target.value }
                    })}
                    placeholder="https://instagram.com/username"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Experience */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brutal-blue border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Briefcase size={24} />
            </div>
            <h2 className="text-2xl">Experience</h2>
          </div>
          <Button variant="outline" size="sm" onClick={addExperience} className="gap-2">
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {currentResume.experiences.map((exp) => (
            <Card key={exp.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeExperience(exp.id)}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    placeholder="Tech Corp"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                    placeholder="Senior Developer"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                    placeholder="San Francisco, CA"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Company URL</Label>
                  <Input
                    value={exp.companyUrl}
                    onChange={(e) => updateExperience(exp.id, { companyUrl: e.target.value })}
                    placeholder="https://company.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Employment Type</Label>
                  <select
                    value={exp.employmentType}
                    onChange={(e) => updateExperience(exp.id, { employmentType: e.target.value })}
                    className="brutal-input w-full px-2 py-2"
                  >
                    <option value="">Select type</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={exp.endDate}
                    disabled={exp.current}
                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  />
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                      className="w-4 h-4 border-2 border-black"
                    />
                    <label htmlFor={`current-${exp.id}`} className="text-xs font-bold uppercase">
                      Currently working here
                    </label>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                    placeholder="Describe your responsibilities and achievements..."
                  />
                </div>
                {/* Highlights */}
                <div className="space-y-2 md:col-span-2">
                  <div className="flex justify-between items-center">
                    <Label>Key Achievements / Highlights</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addHighlight(exp.id)}
                      className="text-xs gap-1"
                    >
                      <Plus size={14} /> Add Highlight
                    </Button>
                  </div>
                  {(exp.highlights || []).map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-center gap-2">
                      <Input
                        value={highlight}
                        onChange={(e) => updateHighlight(exp.id, hIndex, e.target.value)}
                        placeholder="• Achieved 25% revenue growth..."
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeHighlight(exp.id, hIndex)}
                        className="text-brutal-red"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brutal-yellow border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <GraduationCap size={24} />
            </div>
            <h2 className="text-2xl">Education</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({
              education: [...currentResume.education, { id: crypto.randomUUID(), school: '', degree: '', fieldOfStudy: '', location: '', startDate: '', endDate: '', current: false, description: '', gpa: '', schoolUrl: '', coursework: [] }]
            })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {currentResume.education.map((edu) => (
            <Card key={edu.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({ education: currentResume.education.filter(e => e.id !== edu.id) })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>School</Label>
                  <Input
                    value={edu.school}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, school: e.target.value } : ed)
                    })}
                    placeholder="University of Technology"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, degree: e.target.value } : ed)
                    })}
                    placeholder="B.S. in Computer Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Field of Study</Label>
                  <Input
                    value={edu.fieldOfStudy}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, fieldOfStudy: e.target.value } : ed)
                    })}
                    placeholder="Computer Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label>GPA</Label>
                  <Input
                    value={edu.gpa}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, gpa: e.target.value } : ed)
                    })}
                    placeholder="3.8/4.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>School URL</Label>
                  <Input
                    value={edu.schoolUrl}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, schoolUrl: e.target.value } : ed)
                    })}
                    placeholder="https://university.edu"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, startDate: e.target.value } : ed)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={edu.endDate}
                    disabled={edu.current}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, endDate: e.target.value } : ed)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={edu.location}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, location: e.target.value } : ed)
                    })}
                    placeholder="Boston, MA"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Relevant Coursework</Label>
                  <Input
                    value={(edu.coursework || []).join(', ')}
                    onChange={(e) => updateCurrentResume({
                      education: currentResume.education.map(ed => ed.id === edu.id ? { ...ed, coursework: e.target.value.split(',').map(c => c.trim()).filter(Boolean) } : ed)
                    })}
                    placeholder="Data Structures, Algorithms, Machine Learning (comma separated)"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brutal-red border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <FolderKanban size={24} />
            </div>
            <h2 className="text-2xl">Projects</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({
              projects: [...currentResume.projects, { id: crypto.randomUUID(), name: '', description: '', link: '', technologies: [], startDate: '', endDate: '', role: '' }]
            })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {currentResume.projects.map((proj) => (
            <Card key={proj.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({ projects: currentResume.projects.filter(p => p.id !== proj.id) })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Project Name</Label>
                  <Input
                    value={proj.name}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, name: e.target.value } : p)
                    })}
                    placeholder="My Awesome Project"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Link</Label>
                  <Input
                    value={proj.link}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, link: e.target.value } : p)
                    })}
                    placeholder="https://github.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input
                    value={proj.role}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, role: e.target.value } : p)
                    })}
                    placeholder="Lead Developer"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={proj.startDate}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, startDate: e.target.value } : p)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={proj.endDate}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, endDate: e.target.value } : p)
                    })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Technologies Used</Label>
                  <Input
                    value={(proj.technologies || []).join(', ')}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, technologies: e.target.value.split(',').map(t => t.trim()).filter(Boolean) } : p)
                    })}
                    placeholder="React, Node.js, MongoDB (comma separated)"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={proj.description}
                    onChange={(e) => updateCurrentResume({
                      projects: currentResume.projects.map(p => p.id === proj.id ? { ...p, description: e.target.value } : p)
                    })}
                    placeholder="Describe the project..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Custom Sections */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brutal-white border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Layers size={24} />
            </div>
            <h2 className="text-2xl">Custom Sections</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={addCustomSection}
            className="gap-2"
          >
            <Plus size={16} />
            Add Section
          </Button>
        </div>

        <div className="space-y-6">
          {(currentResume.customSections || []).map((section) => (
            <Card key={section.id} className="relative group">
              <CardContent className="pt-10 space-y-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({
                    customSections: currentResume.customSections.filter(s => s.id !== section.id)
                  })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Section Title</Label>
                  <Input
                    value={section.title}
                    onChange={(e) => updateCurrentResume({
                      customSections: currentResume.customSections.map(s => s.id === section.id ? { ...s, title: e.target.value } : s)
                    })}
                    placeholder="e.g., Volunteer Work, Interests, etc."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Content</Label>
                  <Textarea
                    value={section.content}
                    onChange={(e) => updateCurrentResume({
                      customSections: currentResume.customSections.map(s => s.id === section.id ? { ...s, content: e.target.value } : s)
                    })}
                    placeholder="Enter details for this section..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brutal-green border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Code size={24} />
            </div>
            <h2 className="text-2xl">Skills</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ skills: [...currentResume.skills, { id: crypto.randomUUID(), name: '', level: 3, category: '' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <Card>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {currentResume.skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2 flex-wrap">
                <Input
                  value={skill.name}
                  onChange={(e) => updateCurrentResume({
                    skills: currentResume.skills.map(s => s.id === skill.id ? { ...s, name: e.target.value } : s)
                  })}
                  placeholder="Skill name"
                  className="flex-1 min-w-[120px]"
                />
                <select
                  value={skill.category}
                  onChange={(e) => updateCurrentResume({
                    skills: currentResume.skills.map(s => s.id === skill.id ? { ...s, category: e.target.value } : s)
                  })}
                  className="brutal-input w-32 px-2 py-2 text-sm"
                >
                  <option value="">Category</option>
                  <option value="Programming">Programming</option>
                  <option value="Frameworks">Frameworks</option>
                  <option value="Tools">Tools</option>
                  <option value="Languages">Languages</option>
                  <option value="Databases">Databases</option>
                  <option value="Soft Skills">Soft Skills</option>
                  <option value="Other">Other</option>
                </select>
                <select
                  value={skill.level}
                  onChange={(e) => updateCurrentResume({
                    skills: currentResume.skills.map(s => s.id === skill.id ? { ...s, level: parseInt(e.target.value) } : s)
                  })}
                  className="brutal-input w-20 px-2 text-sm"
                >
                  {[1, 2, 3, 4, 5].map(l => (
                    <option key={l} value={l}>{l}/5</option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-brutal-red"
                  onClick={() => updateCurrentResume({
                    skills: currentResume.skills.filter(s => s.id !== skill.id)
                  })}
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Languages */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#9333ea] border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Languages size={24} />
            </div>
            <h2 className="text-2xl">Languages</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ languages: [...(currentResume.languages || []), { id: crypto.randomUUID(), name: '', proficiency: 'intermediate' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <Card>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {(currentResume.languages || []).map((lang) => (
              <div key={lang.id} className="flex items-center gap-4">
                <Input
                  value={lang.name}
                  onChange={(e) => updateCurrentResume({
                    languages: (currentResume.languages || []).map(l => l.id === lang.id ? { ...l, name: e.target.value } : l)
                  })}
                  placeholder="Language (e.g., English)"
                  className="flex-1"
                />
                <select
                  value={lang.proficiency}
                  onChange={(e) => updateCurrentResume({
                    languages: (currentResume.languages || []).map(l => l.id === lang.id ? { ...l, proficiency: e.target.value as any } : l)
                  })}
                  className="brutal-input w-32 px-2"
                >
                  <option value="native">Native</option>
                  <option value="fluent">Fluent</option>
                  <option value="advanced">Advanced</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="basic">Basic</option>
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-brutal-red"
                  onClick={() => updateCurrentResume({
                    languages: (currentResume.languages || []).filter(l => l.id !== lang.id)
                  })}
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Certifications */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#06b6d4] border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award size={24} />
            </div>
            <h2 className="text-2xl">Certifications</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ certifications: [...(currentResume.certifications || []), { id: crypto.randomUUID(), name: '', issuer: '', date: '', expiryDate: '', credentialId: '', link: '' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {(currentResume.certifications || []).map((cert) => (
            <Card key={cert.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({ certifications: (currentResume.certifications || []).filter(c => c.id !== cert.id) })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Certification Name</Label>
                  <Input
                    value={cert.name}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, name: e.target.value } : c)
                    })}
                    placeholder="AWS Solutions Architect"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Issuer</Label>
                  <Input
                    value={cert.issuer}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, issuer: e.target.value } : c)
                    })}
                    placeholder="Amazon Web Services"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date Obtained</Label>
                  <Input
                    type="month"
                    value={cert.date}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, date: e.target.value } : c)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input
                    type="month"
                    value={cert.expiryDate}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, expiryDate: e.target.value } : c)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Credential ID</Label>
                  <Input
                    value={cert.credentialId}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, credentialId: e.target.value } : c)
                    })}
                    placeholder="AWS-123456"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Verification Link</Label>
                  <Input
                    value={cert.link}
                    onChange={(e) => updateCurrentResume({
                      certifications: (currentResume.certifications || []).map(c => c.id === cert.id ? { ...c, link: e.target.value } : c)
                    })}
                    placeholder="https://..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#f59e0b] border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Medal size={24} />
            </div>
            <h2 className="text-2xl">Awards & Achievements</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ awards: [...(currentResume.awards || []), { id: crypto.randomUUID(), title: '', issuer: '', date: '', description: '' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {(currentResume.awards || []).map((award) => (
            <Card key={award.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({ awards: (currentResume.awards || []).filter(a => a.id !== award.id) })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Award Title</Label>
                  <Input
                    value={award.title}
                    onChange={(e) => updateCurrentResume({
                      awards: (currentResume.awards || []).map(a => a.id === award.id ? { ...a, title: e.target.value } : a)
                    })}
                    placeholder="Employee of the Year"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Issuer / Organization</Label>
                  <Input
                    value={award.issuer}
                    onChange={(e) => updateCurrentResume({
                      awards: (currentResume.awards || []).map(a => a.id === award.id ? { ...a, issuer: e.target.value } : a)
                    })}
                    placeholder="Tech Corp"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Date</Label>
                  <Input
                    type="month"
                    value={award.date}
                    onChange={(e) => updateCurrentResume({
                      awards: (currentResume.awards || []).map(a => a.id === award.id ? { ...a, date: e.target.value } : a)
                    })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={award.description}
                    onChange={(e) => updateCurrentResume({
                      awards: (currentResume.awards || []).map(a => a.id === award.id ? { ...a, description: e.target.value } : a)
                    })}
                    placeholder="Describe the achievement..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#ec4899] border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Globe size={24} />
            </div>
            <h2 className="text-2xl">Interests & Hobbies</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ interests: [...(currentResume.interests || []), { id: crypto.randomUUID(), name: '' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <Card>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
            {(currentResume.interests || []).map((interest) => (
              <div key={interest.id} className="flex items-center gap-4">
                <Input
                  value={interest.name}
                  onChange={(e) => updateCurrentResume({
                    interests: (currentResume.interests || []).map(i => i.id === interest.id ? { ...i, name: e.target.value } : i)
                  })}
                  placeholder="Interest or hobby (e.g., Photography)"
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-brutal-red"
                  onClick={() => updateCurrentResume({
                    interests: (currentResume.interests || []).filter(i => i.id !== interest.id)
                  })}
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Volunteer Experience */}
      <section className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#8b5cf6] border-4 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award size={24} />
            </div>
            <h2 className="text-2xl">Volunteer Experience</h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateCurrentResume({ volunteer: [...(currentResume.volunteer || []), { id: crypto.randomUUID(), organization: '', role: '', location: '', startDate: '', endDate: '', current: false, description: '' }] })}
            className="gap-2"
          >
            <Plus size={16} />
            Add
          </Button>
        </div>

        <div className="space-y-6">
          {(currentResume.volunteer || []).map((vol) => (
            <Card key={vol.id} className="relative group">
              <CardContent className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 text-brutal-red opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => updateCurrentResume({ volunteer: (currentResume.volunteer || []).filter(v => v.id !== vol.id) })}
                >
                  <Trash2 size={18} />
                </Button>

                <div className="space-y-2">
                  <Label>Organization</Label>
                  <Input
                    value={vol.organization}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, organization: e.target.value } : v)
                    })}
                    placeholder="Red Cross"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input
                    value={vol.role}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, role: e.target.value } : v)
                    })}
                    placeholder="Volunteer Coordinator"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={vol.location}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, location: e.target.value } : v)
                    })}
                    placeholder="New York, NY"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={vol.startDate}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, startDate: e.target.value } : v)
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={vol.endDate}
                    disabled={vol.current}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, endDate: e.target.value } : v)
                    })}
                  />
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      id={`vol-current-${vol.id}`}
                      checked={vol.current}
                      onChange={(e) => updateCurrentResume({
                        volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, current: e.target.checked } : v)
                      })}
                      className="w-4 h-4 border-2 border-black"
                    />
                    <label htmlFor={`vol-current-${vol.id}`} className="text-xs font-bold uppercase">
                      Currently volunteering
                    </label>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={vol.description}
                    onChange={(e) => updateCurrentResume({
                      volunteer: (currentResume.volunteer || []).map(v => v.id === vol.id ? { ...v, description: e.target.value } : v)
                    })}
                    placeholder="Describe your volunteer work and achievements..."
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
