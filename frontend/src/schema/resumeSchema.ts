import { z } from "zod";

export const PersonalInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  address: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  portfolio: z.string().optional(),
  summary: z.string().optional(),
});

export const ExperienceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  company: z.string().min(1, "Company is required"),
  location: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  description: z.string().optional(),
});

export const EducationSchema = z.object({
  institution: z.string().min(1, "Institution is required"),
  degree: z.string().min(1, "Degree is required"),
  fieldOfStudy: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const ProjectSchema = z.object({
  title: z.string().min(1, "Project title is required"),
  link: z.string().optional(),
  description: z.string().optional(),
});

export const LanguageSchema = z.object({
  name: z.string().min(1, "Language is required"),
  proficiency: z.string().optional(), // e.g. Fluent, Native, Basic
});

export const ResumeSchema = z.object({
  title: z.string(),
  personalInfo: PersonalInfoSchema,
  experience: z.array(ExperienceSchema),
  education: z.array(EducationSchema),
  skills: z.array(z.string()),
  projects: z.array(ProjectSchema),
  languages: z.array(LanguageSchema),
  template: z.enum(["Classic", "Modern", "Creative", "Professional", "Minimalist"]),
});

export type ResumeData = z.infer<typeof ResumeSchema>;

export const DefaultResumeData: ResumeData = {
  title: "My Resume",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
  template: "Modern",
};
