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
        password: "password",
        name: "Test User",
      });
    authToken = registerRes.body.token;
  });

  it("should create a job", async () => {
    const response = await request(app)
      .post("/jobs")
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        title: "Test Job",
        description: "Test Job Description",
        status: "pending",
      });
    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Job created successfully");
    expect(response.body.job).toHaveProperty("id");
    createJobId = response.body.job.id;
  });

  it("should get all jobs", async () => {
    const response = await request(app)
      .get("/jobs")
      .set("Authorization", `Bearer ${authToken}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Jobs fetched successfully");
    expect(response.body.jobs).toBeInstanceOf(Array);
  });

  it("should get a job by id", async () => {
    const response = await request(app)
      .get(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Job fetched successfully");
    expect(response.body.job).toHaveProperty("id", createJobId);
  });

  it("should update a job", async () => {
    const response = await request(app)
      .put(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`)
      .send({
        title: "Updated Job",
        description: "Updated Job Description",
        status: "completed",
      });
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Job updated successfully");
    expect(response.body.job).toHaveProperty("id", createJobId);
    expect(response.body.job).toHaveProperty("status", "completed");
  });

  it("should delete a job", async () => {
    const response = await request(app)
      .delete(`/jobs/${createJobId}`)
      .set("Authorization", `Bearer ${authToken}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Job deleted successfully");
  });
});
