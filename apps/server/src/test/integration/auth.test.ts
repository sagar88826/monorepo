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

describe.skipIf(!mongoAvailable)("Authentication Integration Tests", () => {
  describe("POST /trpc/auth.login", () => {
    it("should login with valid credentials", async () => {
      const response = await request(app).post("/trpc/auth.login").send({
        email: "admin@example.com",
        password: "password",
      });

      expect(response.status).toBe(200);
      expect(response.body.result.data).toHaveProperty("user");
      expect(response.body.result.data).toHaveProperty("token");
      expect(response.body.result.data.user.email).toBe("admin@example.com");
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app).post("/trpc/auth.login").send({
        email: "admin@example.com",
        password: "wrongpassword",
      });

      expect(response.status).toBe(500);
      expect(response.body.error.message).toBe("Invalid credentials");
    });

    it("should validate email format", async () => {
      const response = await request(app).post("/trpc/auth.login").send({
        email: "invalid-email",
        password: "password",
      });

      expect(response.status).toBe(400);
    });
  });

  describe("POST /trpc/auth.register", () => {
    it("should register a new user", async () => {
      const response = await request(app).post("/trpc/auth.register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body.result.data).toHaveProperty("user");
      expect(response.body.result.data).toHaveProperty("token");
      expect(response.body.result.data.user.name).toBe("Test User");
      expect(response.body.result.data.user.email).toBe("test@example.com");
    });

    it("should validate required fields", async () => {
      const response = await request(app).post("/trpc/auth.register").send({
        email: "test@example.com",
        // missing name and password
      });

      expect(response.status).toBe(400);
    });
  });

  describe("POST /trpc/auth.logout", () => {
    it("should logout successfully", async () => {
      const response = await request(app).post("/trpc/auth.logout").send({});

      expect(response.status).toBe(200);
      expect(response.body.result.data.success).toBe(true);
    });
  });

  describe("GET /trpc/auth.me", () => {
    it("should return current user info", async () => {
      const response = await request(app).get("/trpc/auth.me");

      expect(response.status).toBe(200);
      expect(response.body.result.data).toHaveProperty("id");
      expect(response.body.result.data).toHaveProperty("name");
      expect(response.body.result.data).toHaveProperty("email");
    });
  });
});
