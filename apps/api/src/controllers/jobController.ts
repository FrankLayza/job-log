import { Request, Response } from "express";
import prisma from "../prisma.js";

export const createJob = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const { company, role, status, salary, url, appliedAt, notes } = req.body;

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
};

export const updateJob = async (req: Request, res: Response) => {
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
};

export const getJobs = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const allJobs = await prisma.jobApplication.findMany({
      where: {
        userId: req.userId,
      },
      orderBy: {
        appliedAt: "desc", 
      },
    });

    res.json(allJobs);
  } catch (error) {
    console.error("Error retrieving jobs:", error);
    res.status(500).json({ error: "failed to retrieve jobs" });
  }
};

export const getJob = async(req: Request, res: Response) => {
  const { id } = req.params;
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

    res.json(existingJob);
  } catch (error) {
    console.error("Error retrieving job:", error);
    res.status(500).json({ error: "failed to retrieve job" });
  }
};

export const deleteJob = async (req: Request, res: Response) => {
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
}