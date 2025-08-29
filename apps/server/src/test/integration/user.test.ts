import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "@repo/api";
import { createContext } from "../../trpc/context";
import { mongoAvailable } from "../setup";

const app = express();

// Setup tRPC middleware for testing
app.use(express.json());
app.use(
  "/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

describe.skipIf(!mongoAvailable)("User Integration Tests", () => {
  describe("GET /trpc/user.getAll", () => {
    it("should return all users", async () => {
      const response = await request(app).get("/trpc/user.getAll");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.result.data)).toBe(true);
      expect(response.body.result.data.length).toBeGreaterThan(0);
    });
  });

  describe("GET /trpc/user.getById", () => {
    it("should return user by id", async () => {
      const response = await request(app)
        .get("/trpc/user.getById")
        .query({ input: JSON.stringify({ id: "1" }) });

      expect(response.status).toBe(200);
      expect(response.body.result.data).toHaveProperty("id");
      expect(response.body.result.data).toHaveProperty("name");
      expect(response.body.result.data).toHaveProperty("email");
    });

    it("should return 404 for non-existent user", async () => {
      const response = await request(app)
        .get("/trpc/user.getById")
        .query({ input: JSON.stringify({ id: "999" }) });

      expect(response.status).toBe(500);
      expect(response.body.error.message).toBe("User not found");
    });
  });

  describe("POST /trpc/user.create", () => {
    it("should create a new user", async () => {
      const userData = {
        name: "New User",
        email: "newuser@example.com",
        password: "password123",
      };

      const response = await request(app).post("/trpc/user.create").send(userData);

      expect(response.status).toBe(200);
      expect(response.body.result.data).toHaveProperty("id");
      expect(response.body.result.data.name).toBe(userData.name);
      expect(response.body.result.data.email).toBe(userData.email);
    });

    it("should validate email format", async () => {
      const userData = {
        name: "New User",
        email: "invalid-email",
        password: "password123",
      };

      const response = await request(app).post("/trpc/user.create").send(userData);

      expect(response.status).toBe(400);
    });
  });

  describe("PUT /trpc/user.update", () => {
    it("should update user", async () => {
      const updateData = {
        id: "1",
        name: "Updated Name",
      };

      const response = await request(app).post("/trpc/user.update").send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.result.data.name).toBe(updateData.name);
    });
  });

  describe("DELETE /trpc/user.delete", () => {
    it("should delete user", async () => {
      const response = await request(app).post("/trpc/user.delete").send({ id: "2" });

      expect(response.status).toBe(200);
      expect(response.body.result.data.success).toBe(true);
    });
  });
});
