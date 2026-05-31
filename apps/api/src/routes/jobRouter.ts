import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import prisma from "../prisma.js";

const jobRouter = express.Router();

// getAll jobs
jobRouter.get("/", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const allJobs = await prisma.jobApplication.findMany({
      where: {
        userId: req.userId,
      },
      orderBy: {
        appliedAt: "desc", // Good practice to order by most recent application
      },
    });

    res.json(allJobs);
  } catch (error) {
    console.error("Error retrieving jobs:", error);
    res.status(500).json({ error: "failed to retrieve jobs" });
  }
});

// get a specific job
jobRouter.get("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "invalid job ID" });
  }

  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const specificJob = await prisma.jobApplication.findUnique({
      where: { id },
    });

    if (!specificJob) {
      return res.status(404).json({ error: "job not found" });
    }

    // Security check: Ensure the job belongs to the authenticated user
    if (specificJob.userId !== req.userId) {
      return res.status(403).json({ error: "forbidden" });
    }

    res.json(specificJob);
  } catch (error) {
    console.error("Error retrieving job:", error);
    res.status(500).json({ error: "failed to retrieve job" });
  }
});

export default jobRouter;

