import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/authRouter.js";
import jobRouter from "./routes/jobRouter.js";
import {env} from  "./env.js"
dotenv.config();

const app = express();
const PORT = env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "job-log-api",
  });
});

app.use("/auth", authRouter);
app.use("/jobs", jobRouter);

app.listen(PORT, () => {
  console.log(`🚀 Job Log API running on http://localhost:${PORT}`);
  console.log(`❤️  Health check: http://localhost:${PORT}/health`);
});

export default app;
