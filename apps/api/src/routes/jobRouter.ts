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

export default jobRouter;