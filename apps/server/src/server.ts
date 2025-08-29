import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./trpc/appRouter";
import { createContext } from "./trpc/context";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";
import { logger } from "./services/logger";
import { uploadSingle, uploadMultiple, FileService } from "./middleware/upload";

const app = express();

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

// Logging middleware
app.use(
  morgan("combined", {
    stream: { write: (message) => logger.info(message.trim()) },
  })
);

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Static file serving for uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// File upload endpoints
app.post("/upload/single", uploadSingle("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const fileInfo = FileService.getFileInfo(req.file);
    logger.info(`File uploaded: ${fileInfo.filename}`);

    res.json({
      success: true,
      file: fileInfo,
    });
  } catch (error) {
    logger.error("File upload error:", error);
    res.status(500).json({ error: "File upload failed" });
  }
});

app.post("/upload/multiple", uploadMultiple("files", 5), (req, res) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({ error: "No files uploaded" });
    }

    const filesInfo = req.files.map((file) => FileService.getFileInfo(file));
    logger.info(`${filesInfo.length} files uploaded`);

    res.json({
      success: true,
      files: filesInfo,
    });
  } catch (error) {
    logger.error("Multiple file upload error:", error);
    res.status(500).json({ error: "File upload failed" });
  }
});

// tRPC middleware
app.use(
  "/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
    onError: ({ error, path }) => {
      logger.error(`tRPC Error on ${path}:`, error);
    },
  })
);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const startServer = async () => {
  try {
    // Try to connect to database, but don't fail if it's not available
    try {
      await connectDatabase();
      logger.info("Database connected successfully");
    } catch (dbError) {
      logger.warn("Database connection failed, continuing without database:", dbError);
    }

    app.listen(env.PORT, () => {
      logger.info(`Server running on port ${env.PORT}`);
      logger.info(`Environment: ${env.NODE_ENV}`);
      logger.info(`tRPC endpoint: http://localhost:${env.PORT}/trpc`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
