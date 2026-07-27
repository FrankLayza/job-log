import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";
import { CreateJobSchema, UpdateJobSchema } from "@job-log/shared";
import prisma from "../prisma.js";
import {
  createJob,
  deleteJob,
  getJob,
  getJobs,
  updateJob,
} from "../controllers/jobController.js";

const jobRouter = express.Router();

// getAll jobs
jobRouter.get("/", authMiddleware, getJobs);

// get a specific job
jobRouter.get("/:id", authMiddleware, getJob);

// create a job
jobRouter.post(
  "/create",
  authMiddleware,
  validateMiddleware(CreateJobSchema),
  createJob,
);

//update a job status
jobRouter.patch(
  "/:id",
  authMiddleware,
  validateMiddleware(UpdateJobSchema),
  updateJob,
);

//delete a job
jobRouter.delete("/:id", authMiddleware, deleteJob);
export default jobRouter;
