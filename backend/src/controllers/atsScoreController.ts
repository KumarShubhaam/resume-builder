import type { Request, Response } from "express";

export const calculateATSScore = (req: Request, res: Response) => {
  const { resumeData, jobDescription } = req.body;

  if (!resumeData) {
    return res.status(400).json({ error: "resumeData is required" });
  }

  let score = 0;
  let matches: string[] = [];
  let missing: string[] = [];
  const maxScore = 100;

  // Consolidate resume text to analyze
  const resumeText = [
    resumeData.personalInfo?.summary || "",
    ...(resumeData.experience || []).map((e: any) => e.description || ""),
    ...(resumeData.skills || [])
  ]
    .join(" ")
    .toLowerCase();

  // 1. MOCK / GENERAL HEURISTICS (Base 50 points)
  if (resumeData.personalInfo?.summary?.length > 50) score += 10;
  if (resumeData.experience && resumeData.experience.length > 0) score += 20;
  if (resumeData.education && resumeData.education.length > 0) score += 10;
  if (resumeData.skills && resumeData.skills.length >= 5) score += 10;
  else if (resumeData.skills && resumeData.skills.length > 0) score += 5;

  // 2. JOB DESCRIPTION MATCHING (Remaining 50 points)
  if (jobDescription && jobDescription.trim().length > 0) {
    // Basic keyword extraction from Job Description
    const jdWords = jobDescription
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter((word: string) => word.length > 4); // simplistic keyword filter

    const uniqueJDWords = Array.from(new Set(jdWords)) as string[];

    let keywordMatches = 0;
    uniqueJDWords.forEach((word) => {
      if (resumeText.includes(word)) {
        keywordMatches++;
        matches.push(word);
      } else {
        missing.push(word);
      }
    });

    const jdScore = uniqueJDWords.length > 0 
        ? Math.min(50, Math.round((keywordMatches / uniqueJDWords.length) * 50))
        : 0;
        
    score += jdScore;
  } else {
    // If no JD, give a generous default baseline out of the remaining 50 based on action verbs
    const actionVerbs = ["managed", "led", "developed", "created", "designed", "optimized", "increased", "built"];
    let actionVerbsFound = 0;
    actionVerbs.forEach(verb => {
      if (resumeText.includes(verb)) actionVerbsFound++;
    });
    score += Math.min(50, actionVerbsFound * 10);
  }

  // Cap score at 100
  score = Math.min(maxScore, score);

  return res.json({
    score,
    matches: matches.slice(0, 10), // return top matches
    missing: missing.slice(0, 10), // return top missing
    isMock: !jobDescription || jobDescription.trim().length === 0,
    message: score > 75 ? "Excellent!" : score > 50 ? "Good, but could be improved." : "Needs significant improvement.",
  });
};
