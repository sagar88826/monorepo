import mongoose from "mongoose";
import { logger } from "../services/logger";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/mern-trpc-app";

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    logger.info("Connected to MongoDB successfully");
  } catch (error) {
    logger.error("MongoDB connection error:", error);
    throw error; // Let the caller handle the error
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    logger.info("Disconnected from MongoDB");
  } catch (error) {
    logger.error("Error disconnecting from MongoDB:", error);
  }
};
