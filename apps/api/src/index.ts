import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/authRouter.js";
import jobRouter from "./routes/jobRouter.js";
import {env} from  "./env.js"
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
dotenv.config();

const app = express();
const PORT = env.PORT || 3000;

const specs = swaggerJSDoc({
  definition:{
    openapi: "3.0.0",
    info:{
      title: "Job Log API",
      version: "1.0.0",
      description: "API for job log application",
    },
    components:{
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs))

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
