import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../api/client";
import type { ResumeData } from "../schema/resumeSchema";
import "./AtsScorer.css";

const AtsScorer: React.FC = () => {
  const { getValues } = useFormContext<ResumeData>();
  const [jobDescription, setJobDescription] = useState("");
  
  const atsMutation = useMutation({
    mutationFn: async (data: { resumeData: ResumeData; jobDescription: string }) => {
      const response = await apiClient.post("/resumes/ats-score", data);
      return response.data;
    },
  });

  const handleScore = () => {
    atsMutation.mutate({ resumeData: getValues(), jobDescription });
  };

  return (
    <div className="ats-scorer">
      <h2>ATS Score Checker</h2>
      <p className="ats-description">
        Paste a job description below to check your resume's keyword match and ATS score.
        If left blank, a mock score will calculate general heuristics.
      </p>

      <div className="input-group">
        <label>Job Description</label>
        <textarea
          rows={6}
          placeholder="Paste Job Description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>

      <button className="btn-primary" onClick={handleScore} disabled={atsMutation.isPending}>
        {atsMutation.isPending ? "Calculating..." : "Calculate Score"}
      </button>

      {atsMutation.data && (
        <div className="results-panel">
          <div className="score-ring">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className="circle"
                strokeDasharray={`${atsMutation.data.score}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">{atsMutation.data.score}%</text>
            </svg>
            <div className="message">{atsMutation.data.message}</div>
          </div>
          
          <div className="details">
            <div className="matches">
              <h4>Matches</h4>
              {atsMutation.data.matches?.length > 0 ? (
                <div className="pill-container">
                  {atsMutation.data.matches.map((m: string) => (
                    <span key={m} className="pill pill-green">{m}</span>
                  ))}
                </div>
              ) : <span>No specific matches found.</span>}
            </div>

            <div className="missing">
              <h4>Missing Keywords (Actionable)</h4>
              {atsMutation.data.missing?.length > 0 ? (
                 <div className="pill-container">
                   {atsMutation.data.missing.map((m: string) => (
                     <span key={m} className="pill pill-red">{m}</span>
                   ))}
                 </div>
              ) : <span>Looking good!</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AtsScorer;
