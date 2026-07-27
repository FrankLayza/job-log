import request from "supertest";
import { describe, expect, it, beforeAll } from "vitest";
import app from "../index.js";

describe("Jobs API Endpoints", () => {
  let authToken: string;
  let createJobId: string;

  beforeAll(async () => {
    const registerRes = await request(app)
      .post("/auth/register")
      .send({
        email: `tester-${Date.now()}@example.com`,
        password: "password123",
        name: "Test User",
      });
    authToken = registerRes.body.token;
  });

  it("should create a job", async () => {
    const response = await request(app)
      .post("/jobs/create")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        company: "Google",
        role: "Software Engineer",
        status: "APPLIED",
        salary: "$150,000",
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Job logged successfully");
    expect(response.body.newJob).toHaveProperty("id");
    createJobId = response.body.newJob.id;
  });

  it("should get all jobs", async () => {
    const response = await request(app)
      .get("/jobs")
      .set("Authorization", `Bearer ${authToken}`);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should get a job by id", async () => {
    const response = await request(app)
      .get(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("id", createJobId);
  });

  it("should update a job", async () => {
    const response = await request(app)
      .patch(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        status: "INTERVIEWING",
        notes: "Scheduled phone screen",
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Job updated successfully");
    expect(response.body.updatedJob).toHaveProperty("id", createJobId);
    expect(response.body.updatedJob).toHaveProperty("status", "INTERVIEWING");
  });

  it("should delete a job", async () => {
    const response = await request(app)
      .delete(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("job deleted successfully");
  });
});
