import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/authRouter.js";
import jobRouter from "./routes/jobRouter.js";
import {env} from  "./env.js"
import { APPLICATION_STATUSES } from "@job-log/shared";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import cookieParser from "cookie-parser"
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
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "string" },
            email: { type: "string", format: "email" },
            name: { type: "string", nullable: true },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            message: { type: "string" },
            token: { type: "string" },
            user: { $ref: "#/components/schemas/User" },
          },
        },
        ApplicationStatus: {
          type: "string",
          enum: [...APPLICATION_STATUSES],
        },
        JobApplication: {
          type: "object",
          properties: {
            id: { type: "string" },
            company: { type: "string" },
            role: { type: "string" },
            status: { $ref: "#/components/schemas/ApplicationStatus" },
            location: { type: "string", nullable: true },
            salary: { type: "string", nullable: true },
            url: { type: "string", nullable: true },
            notes: { type: "string", nullable: true },
            appliedAt: { type: "string", format: "date-time" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
            userId: { type: "string" },
          },
        },
        CreateJobInput: {
          type: "object",
          required: ["company", "role"],
          properties: {
            company: { type: "string" },
            role: { type: "string" },
            status: { $ref: "#/components/schemas/ApplicationStatus" },
            location: { type: "string" },
            salary: { type: "string" },
            url: { type: "string" },
            notes: { type: "string" },
            appliedAt: { type: "string", format: "date-time" },
          },
        },
        UpdateJobInput: {
          type: "object",
          properties: {
            company: { type: "string" },
            role: { type: "string" },
            status: { $ref: "#/components/schemas/ApplicationStatus" },
            location: { type: "string" },
            salary: { type: "string" },
            url: { type: "string" },
            notes: { type: "string" },
            appliedAt: { type: "string", format: "date-time" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            message: { type: "string" },
            error: { type: "string" },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: { type: "string" },
                  message: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
});

// Middleware
app.use(cookieParser())
app.use(cors({
  origin: true,
  credentials: true,
}));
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
