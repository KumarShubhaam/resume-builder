import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Moon, Sun } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ResumeData } from "../schema/resumeSchema";
import { DefaultResumeData, ResumeSchema } from "../schema/resumeSchema";
import ResumeForm from "../components/ResumeForm";
import AtsScorer from "../components/AtsScorer";
import LivePreview from "../components/LivePreview";
import "./ResumeBuilder.css";

const ResumeBuilder: React.FC = () => {
  const methods = useForm<ResumeData>({
    resolver: zodResolver(ResumeSchema),
    defaultValues: DefaultResumeData,
  });

  const [activeTab, setActiveTab] = useState<"form" | "ats">("form");
  const [theme, setTheme] = useState<"light" | "dark">(
    () => (localStorage.getItem("theme") as "light" | "dark") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Handle saving the selected templates correctly
  const handleThemeChange = () => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  };

  return (
    <FormProvider {...methods}>
      <div className="builder-header">
        <h1>Resume Architect ✨</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="tab-switcher">
            <button 
              className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
              onClick={() => setActiveTab("form")}
            >
              Edit Content
            </button>
            <button 
              className={`tab-btn ${activeTab === 'ats' ? 'active' : ''}`}
              onClick={() => setActiveTab("ats")}
            >
              ATS Score
            </button>
          </div>
          <button 
            type="button"
            onClick={handleThemeChange} 
            style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dark)', padding: '0.5rem'}}
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
          </button>
        </div>
      </div>
      
      <main className="builder-layout">
        <section className="left-pane glass-panel">
          {activeTab === "form" ? <ResumeForm /> : <AtsScorer />}
        </section>
        <section className="right-pane">
          <LivePreview />
        </section>
      </main>
    </FormProvider>
  );
};

export default ResumeBuilder;
