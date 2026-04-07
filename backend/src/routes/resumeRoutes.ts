import express from "express";
import { Resume } from "../models/Resume";
import { calculateATSScore } from "../controllers/atsScoreController";

const router = express.Router();

router.post("/ats-score", calculateATSScore);

router.post("/", async (req, res) => {
  try {
    const resume = new Resume(req.body);
    const savedResume = await resume.save();
    res.status(201).json(savedResume);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json(resume);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const resume = await Resume.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json(resume);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

export default router;
