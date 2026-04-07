import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import type { ResumeData } from "../schema/resumeSchema";
import { PlusCircle, Trash2 } from "lucide-react";
import "./ResumeForm.css";

const ResumeForm: React.FC = () => {
  const { register, control, setValue } = useFormContext<ResumeData>();

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control,
    name: "experience",
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    control,
    name: "education",
  });

  const { fields: projFields, append: appendProj, remove: removeProj } = useFieldArray({
    control,
    name: "projects",
  });

  const { fields: langFields, append: appendLang, remove: removeLang } = useFieldArray({
    control,
    name: "languages",
  });

  return (
    <div className="resume-form-container">
      <section className="form-section">
        <h2>General Info</h2>
        <div className="grid-2">
          <input {...register("title")} placeholder="Resume Name (e.g. Software Engineer)" />
          <select {...register("template")}>
            <option value="Classic">Classic Template</option>
            <option value="Modern">Modern Template</option>
            <option value="Creative">Creative Template</option>
            <option value="Professional">Professional Template</option>
            <option value="Minimalist">Minimalist Template</option>
          </select>
        </div>
      </section>

      <section className="form-section">
        <h2>Personal Details</h2>
        <div className="grid-2">
          <input {...register("personalInfo.fullName")} placeholder="Full Name" />
          <input {...register("personalInfo.email")} placeholder="Email Address" type="email" />
          <input {...register("personalInfo.phone")} placeholder="Phone Number" />
          <input {...register("personalInfo.address")} placeholder="Location / Address" />
          <input {...register("personalInfo.portfolio")} placeholder="Portfolio URL (Optional)" />
        </div>
        <textarea {...register("personalInfo.summary")} placeholder="Professional Summary" rows={4} />
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Experience</h2>
          <button type="button" className="btn-icon" onClick={() => appendExp({ title: "", company: "" })}>
            <PlusCircle size={20} /> Add
          </button>
        </div>
        {expFields.map((field, index) => (
          <div key={field.id} className="field-group">
            <div className="group-header">
              <span>Experience {index + 1}</span>
              <button type="button" onClick={() => removeExp(index)} className="btn-delete"><Trash2 size={16} /></button>
            </div>
            <div className="grid-2">
              <input {...register(`experience.${index}.title`)} placeholder="Job Title" />
              <input {...register(`experience.${index}.company`)} placeholder="Company" />
              <input {...register(`experience.${index}.startDate`)} placeholder="Start Date" />
              <input {...register(`experience.${index}.endDate`)} placeholder="End Date" />
            </div>
            <textarea {...register(`experience.${index}.description`)} placeholder="Responsibilities/Achievements" rows={3} />
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Education</h2>
          <button type="button" className="btn-icon" onClick={() => appendEdu({ institution: "", degree: "" })}>
            <PlusCircle size={20} /> Add
          </button>
        </div>
        {eduFields.map((field, index) => (
          <div key={field.id} className="field-group">
            <div className="group-header">
              <span>Education {index + 1}</span>
              <button type="button" onClick={() => removeEdu(index)} className="btn-delete"><Trash2 size={16} /></button>
            </div>
            <div className="grid-2">
              <input {...register(`education.${index}.institution`)} placeholder="Institution" />
              <input {...register(`education.${index}.degree`)} placeholder="Degree" />
              <input {...register(`education.${index}.fieldOfStudy`)} placeholder="Field of Study" />
              <input {...register(`education.${index}.startDate`)} placeholder="Start Date" />
              <input {...register(`education.${index}.endDate`)} placeholder="End Date" />
            </div>
          </div>
        ))}
      </section>
      
      <section className="form-section">
        <div className="section-header">
          <h2>Projects</h2>
          <button type="button" className="btn-icon" onClick={() => appendProj({ title: "", link: "", description: "" })}>
            <PlusCircle size={20} /> Add
          </button>
        </div>
        {projFields.map((field, index) => (
          <div key={field.id} className="field-group">
            <div className="group-header">
              <span>Project {index + 1}</span>
              <button type="button" onClick={() => removeProj(index)} className="btn-delete"><Trash2 size={16} /></button>
            </div>
            <div className="grid-2">
              <input {...register(`projects.${index}.title`)} placeholder="Project Title" />
              <input {...register(`projects.${index}.link`)} placeholder="Project Link (Optional)" />
            </div>
            <textarea {...register(`projects.${index}.description`)} placeholder="Description" rows={3} />
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Languages</h2>
          <button type="button" className="btn-icon" onClick={() => appendLang({ name: "", proficiency: "" })}>
            <PlusCircle size={20} /> Add
          </button>
        </div>
        {langFields.map((field, index) => (
          <div key={field.id} className="field-group">
            <div className="group-header">
              <span>Language {index + 1}</span>
              <button type="button" onClick={() => removeLang(index)} className="btn-delete"><Trash2 size={16} /></button>
            </div>
            <div className="grid-2">
              <input {...register(`languages.${index}.name`)} placeholder="Language (e.g. English)" />
              <input {...register(`languages.${index}.proficiency`)} placeholder="Proficiency (e.g. Fluent)" />
            </div>
          </div>
        ))}
      </section>
      
      <section className="form-section">
        <h2>Skills</h2>
        <p className="hint">Comma-separated list (e.g. React, Node.js, TypeScript)</p>
        <textarea 
          placeholder="React, Node.js, ..." 
          rows={3} 
          onChange={(e) => {
            const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(s => s);
            setValue("skills", skillsArray);
          }}  
        />
      </section>
    </div>
  );
};

export default ResumeForm;
