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

// create a job
jobRouter.post("/create", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const { company, role, status, salary, url, appliedAt, notes } = req.body;

    // Validate required fields
    if (!company || !role) {
      return res
        .status(400)
        .json({ error: "company and role are required fields" });
    }

    // Parse appliedAt date if provided by the frontend
    let parsedAppliedAt: Date | undefined = undefined;
    if (appliedAt) {
      const dateObj = new Date(appliedAt);
      if (!isNaN(dateObj.getTime())) {
        parsedAppliedAt = dateObj;
      } else {
        return res
          .status(400)
          .json({ error: "invalid date format for appliedAt" });
      }
    }

    const newJob = await prisma.jobApplication.create({
      data: {
        company,
        role,
        status: status || undefined,
        salary,
        url,
        appliedAt: parsedAppliedAt,
        userId: req.userId,
        notes,
      },
    });

    res.status(201).json({ message: "Job logged successfully", newJob });
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ error: "failed to create job application" });
  }
});

//update a job status
jobRouter.patch("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { status, notes, company, salary, location, url, role } = req.body;
  if (typeof id !== "string") {
    return res.status(400).json({ error: "invalid job ID" });
  }
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "unauthorized user" });
    }

    const existingJob = await prisma.jobApplication.findUnique({
      where: { id },
    });

    if (!existingJob) {
      return res.status(404).json({ error: "job not found" });
    }

    if (existingJob.userId !== req.userId) {
      return res.status(403).json({ error: "forbidden" });
    }

    const updatedJob = await prisma.jobApplication.update({
      where: { id },
      data: {
        status: status !== undefined ? status : undefined,
        notes: notes !== undefined ? notes : undefined,
        company: company !== undefined ? company : undefined,
        salary: salary !== undefined ? salary : undefined,
        url: url !== undefined ? url : undefined,
        location: location !== undefined ? location : undefined,
        role: role !== undefined ? role : undefined,
      },
    });

    res.json({ message: "Job updated successfully", updatedJob });
  } catch (error) {
    console.error("Error updating job:", error);
    res.status(500).json({ error: "failed to update job" });
  }
});

//delete a job
jobRouter.delete("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  if (typeof id !== "string") {
    return res.status(400).json({ message: "invalid job ID" });
  }
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "unauthorized" });
    }
    const existingJob = await prisma.jobApplication.findUnique({
      where: { id },
    });
    if (!existingJob) {
      return res.status(404).json({ message: "job not found" });
    }
    if (existingJob.userId !== req.userId) {
      return res.status(403).json({ message: "forbidden" });
    }
    await prisma.jobApplication.delete({
      where: { id },
    });

    res.json({ message: "job deleted successfully" });
  } catch (error) {
    console.error("Error deleting job:", error);
    res.status(500).json({ error: "failed to delete job" });
  }
});
export default jobRouter;
