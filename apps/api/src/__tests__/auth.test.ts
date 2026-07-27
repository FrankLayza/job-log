import request from "supertest"
import app from "../index.js"
import { describe, it, expect } from "vitest";

describe("Auth", () => {
    it("should register a new user", async () => {
        const response = await request(app).post("/auth/register").send({
            email: "test@example.com",
            password: "password",
            name: "Test",
        });
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("user created");
        expect(response.body.user).toHaveProperty("id");
    });

    it("should login a user", async () => {
        const response = await request(app).post("/auth/login").send({
            email: "test@example.com",
            password: "password",
        });
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Login Successful");
        expect(response.body.user).toHaveProperty("id");
    });

    it("should return error for non existent user", async () => {
        const response = await request(app).post("/auth/login").send({
            email: "nonexistent@example.com",
            password: "password",
        });
        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("invalid user or password");
    });

    it("should return error for existing user", async () => {
        const response = await request(app).post("/auth/register").send({
            email: "test@example.com",
            password: "password",
            name: "Test",
        });
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("user already exists");
    });
});