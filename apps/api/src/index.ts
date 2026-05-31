import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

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

// TODO: Add routes
// app.use("/api/auth", authRouter);
// app.use("/api/jobs", jobsRouter);

app.listen(PORT, () => {
  console.log(`🚀 Job Log API running on http://localhost:${PORT}`);
  console.log(`❤️  Health check: http://localhost:${PORT}/health`);
});

export default app;
