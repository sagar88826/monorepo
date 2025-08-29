import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../router";

// User schema
export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof userSchema>;

// Mock data for demonstration
const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const userRouter = router({
  // Get all users
  getAll: publicProcedure.query(() => {
    return users;
  }),

  // Get user by ID
  getById: publicProcedure.input(z.object({ id: z.string() })).query(({ input }) => {
    const user = users.find((u) => u.id === input.id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }),

  // Create user
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
      })
    )
    .mutation(({ input }) => {
      const newUser: User = {
        id: String(users.length + 1),
        name: input.name,
        email: input.email,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      users.push(newUser);
      return newUser;
    }),

  // Update user (protected)
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).optional(),
        email: z.string().email().optional(),
      })
    )
    .mutation(({ input }) => {
      const userIndex = users.findIndex((u) => u.id === input.id);
      if (userIndex === -1) {
        throw new Error("User not found");
      }

      const updatedUser = {
        ...users[userIndex],
        ...input,
        updatedAt: new Date(),
      };
      users[userIndex] = updatedUser;
      return updatedUser;
    }),

  // Delete user (protected)
  delete: protectedProcedure.input(z.object({ id: z.string() })).mutation(({ input }) => {
    const userIndex = users.findIndex((u) => u.id === input.id);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    const deletedUser = users.splice(userIndex, 1)[0];
    return deletedUser;
  }),
});
