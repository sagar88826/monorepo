import { z } from "zod";
import { router, publicProcedure } from "../router";

// File schemas
export const fileUploadSchema = z.object({
  filename: z.string(),
  originalName: z.string(),
  mimetype: z.string(),
  size: z.number(),
  url: z.string(),
});

export const fileDeleteSchema = z.object({
  filename: z.string(),
});

export type FileUpload = z.infer<typeof fileUploadSchema>;
export type FileDelete = z.infer<typeof fileDeleteSchema>;

// Mock file storage (in real app, this would be a database)
const files: FileUpload[] = [];

export const fileRouter = router({
  // Get all files
  getAll: publicProcedure.query(() => {
    return files;
  }),

  // Get file by filename
  getByFilename: publicProcedure.input(z.object({ filename: z.string() })).query(({ input }) => {
    const file = files.find((f) => f.filename === input.filename);
    if (!file) {
      throw new Error("File not found");
    }
    return file;
  }),

  // Upload file (metadata only - actual upload handled by Express middleware)
  upload: publicProcedure.input(fileUploadSchema).mutation(({ input }) => {
    const newFile: FileUpload = {
      ...input,
    };

    files.push(newFile);
    return newFile;
  }),

  // Delete file
  delete: publicProcedure.input(fileDeleteSchema).mutation(({ input }) => {
    const index = files.findIndex((f) => f.filename === input.filename);
    if (index === -1) {
      throw new Error("File not found");
    }

    const deletedFile = files.splice(index, 1)[0];
    return { success: true, file: deletedFile };
  }),

  // Get files by type
  getByType: publicProcedure
    .input(
      z.object({
        type: z.enum(["image", "document", "all"]).default("all"),
      })
    )
    .query(({ input }) => {
      if (input.type === "all") {
        return files;
      }

      return files.filter((file) => {
        if (input.type === "image") {
          return file.mimetype.startsWith("image/");
        }
        if (input.type === "document") {
          return !file.mimetype.startsWith("image/");
        }
        return true;
      });
    }),
});
