import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import resumeRoutes from "./routes/resumeRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/resumes", resumeRoutes);

// Database Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/resume-builder")
  .then(() => {
    console.log("Connected to MongoDB established");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
