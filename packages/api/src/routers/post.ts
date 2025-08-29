import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../router";

// Post schema
export const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  authorId: z.string(),
  published: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Post = z.infer<typeof postSchema>;

// Mock data for demonstration
const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with tRPC",
    content: "tRPC is a fantastic way to build type-safe APIs...",
    authorId: "1",
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    title: "Building Monorepos with Turborepo",
    content: "Turborepo makes managing monorepos a breeze...",
    authorId: "2",
    published: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const postRouter = router({
  // Get all posts
  getAll: publicProcedure
    .input(
      z
        .object({
          published: z.boolean().optional(),
          authorId: z.string().optional(),
        })
        .optional()
    )
    .query(({ input }) => {
      let filteredPosts = posts;

      if (input?.published !== undefined) {
        filteredPosts = filteredPosts.filter((p) => p.published === input.published);
      }

      if (input?.authorId) {
        filteredPosts = filteredPosts.filter((p) => p.authorId === input.authorId);
      }

      return filteredPosts;
    }),

  // Get post by ID
  getById: publicProcedure.input(z.object({ id: z.string() })).query(({ input }) => {
    const post = posts.find((p) => p.id === input.id);
    if (!post) {
      throw new Error("Post not found");
    }
    return post;
  }),

  // Create post (protected)
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        authorId: z.string(),
        published: z.boolean().default(false),
      })
    )
    .mutation(({ input }) => {
      const newPost: Post = {
        id: String(posts.length + 1),
        title: input.title,
        content: input.content,
        authorId: input.authorId,
        published: input.published,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      posts.push(newPost);
      return newPost;
    }),

  // Update post (protected)
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        published: z.boolean().optional(),
      })
    )
    .mutation(({ input }) => {
      const postIndex = posts.findIndex((p) => p.id === input.id);
      if (postIndex === -1) {
        throw new Error("Post not found");
      }

      const updatedPost = {
        ...posts[postIndex],
        ...input,
        updatedAt: new Date(),
      };
      posts[postIndex] = updatedPost;
      return updatedPost;
    }),

  // Delete post (protected)
  delete: protectedProcedure.input(z.object({ id: z.string() })).mutation(({ input }) => {
    const postIndex = posts.findIndex((p) => p.id === input.id);
    if (postIndex === -1) {
      throw new Error("Post not found");
    }

    const deletedPost = posts.splice(postIndex, 1)[0];
    return deletedPost;
  }),
});
