import { z } from "zod";
import { router, publicProcedure } from "../router";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

export const authResponseSchema = z.object({
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
  }),
  token: z.string(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

export const authRouter = router({
  // Login - implementation will be provided by server context
  login: publicProcedure.input(loginSchema).mutation(({ input }) => {
    // This will be overridden in the server implementation
    throw new Error("Login implementation not found");
  }),

  // Register - implementation will be provided by server context
  register: publicProcedure.input(registerSchema).mutation(({ input }) => {
    // This will be overridden in the server implementation
    throw new Error("Register implementation not found");
  }),

  // Logout
  logout: publicProcedure.mutation(() => {
    // Simple logout logic
    return { success: true };
  }),

  // Get current user
  me: publicProcedure.query(() => {
    // Mock current user logic - will be overridden in server
    return {
      id: "1",
      name: "Current User",
      email: "user@example.com",
    };
  }),
});
