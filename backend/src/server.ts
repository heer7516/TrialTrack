import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to the TrialTrack API!",
    status: "Running",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "TrialTrack backend is healthy.",
  });
});

app.listen(PORT, () => {
  console.log(`TrialTrack API running on port ${PORT}`);
});