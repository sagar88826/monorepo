import { router, publicProcedure, protectedProcedure } from "./router";
import { userRouter, postRouter, fileRouter, loginSchema, registerSchema } from "@repo/api";
import { AuthService } from "../services/auth";

// Create auth router with real implementations
const authRouter = router({
  // Login with real database authentication
  login: publicProcedure.input(loginSchema).mutation(async ({ input }) => {
    return AuthService.login(input);
  }),

  // Register with real database storage
  register: publicProcedure.input(registerSchema).mutation(async ({ input }) => {
    return AuthService.register(input);
  }),

  // Logout
  logout: publicProcedure.mutation(() => {
    return { success: true };
  }),

  // Get current user
  me: protectedProcedure.query(async ({ ctx }) => {
    if (!ctx.user) {
      throw new Error("User not authenticated");
    }
    return AuthService.getCurrentUser(ctx.user.id);
  }),
});

// Create the main app router with real implementations
export const appRouter = router({
  user: userRouter,
  post: postRouter,
  auth: authRouter,
  file: fileRouter,
});

export type AppRouter = typeof appRouter;
