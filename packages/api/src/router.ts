import { initTRPC } from "@trpc/server";
import { z } from "zod";

// Initialize tRPC
export const t = initTRPC.create({
  errorFormatter({ shape }) {
    return shape;
  },
});

// Base router and procedure helpers
export const router = t.router;
export const publicProcedure = t.procedure;

// Middleware for authentication (example)
const isAuthed = t.middleware(({ next, ctx }) => {
  // Add your auth logic here
  return next({
    ctx: {
      ...ctx,
      // user: validated user from JWT
    },
  });
});

export const protectedProcedure = publicProcedure.use(isAuthed);
