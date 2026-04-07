import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  startDate: String,
  endDate: String,
  description: String,
});

const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  fieldOfStudy: String,
  startDate: String,
  endDate: String,
});

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "anonymous" }, 
    title: { type: String, default: "Untitled Resume" },
    personalInfo: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: String,
      address: String,
      linkedin: String,
      github: String,
      summary: String,
    },
    experience: [sectionSchema],
    education: [educationSchema],
    skills: [String],
    template: { type: String, default: "Classic" },
  },
  { timestamps: true }
);

export const Resume = mongoose.model("Resume", resumeSchema);
