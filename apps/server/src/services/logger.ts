import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import path from "path";
import fs from "fs";
import { env } from "../config/env";

// Ensure logs directory exists
const logsDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Custom format for console output
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message, service, ...meta }) => {
    let metaStr = "";
    if (Object.keys(meta).length > 0) {
      metaStr = ` ${JSON.stringify(meta)}`;
    }
    return `${timestamp} [${service}] ${level}: ${message}${metaStr}`;
  })
);

// Custom format for file output
const fileFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Create daily rotate file transport for general logs
const dailyRotateFileTransport = new DailyRotateFile({
  filename: path.join(logsDir, "application-%DATE%.log"),
  datePattern: "YYYY-MM-DD",
  zippedArchive: true,
  maxSize: "20m",
  maxFiles: "14d", // Keep logs for 14 days
  format: fileFormat,
});

// Create daily rotate file transport for error logs
const errorRotateFileTransport = new DailyRotateFile({
  filename: path.join(logsDir, "error-%DATE%.log"),
  datePattern: "YYYY-MM-DD",
  zippedArchive: true,
  maxSize: "20m",
  maxFiles: "30d", // Keep error logs for 30 days
  level: "error",
  format: fileFormat,
});

// Create the logger
export const logger = winston.createLogger({
  level: env.NODE_ENV === "production" ? "info" : "debug",
  defaultMeta: { service: "mern-trpc-server" },
  transports: [dailyRotateFileTransport, errorRotateFileTransport],
  // Handle uncaught exceptions and rejections
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, "exceptions.log"),
      format: fileFormat,
    }),
  ],
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, "rejections.log"),
      format: fileFormat,
    }),
  ],
});

// Add console transport for non-production environments
if (env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: consoleFormat,
    })
  );
}

// Add event listeners for rotate events
dailyRotateFileTransport.on("rotate", (oldFilename, newFilename) => {
  logger.info("Log file rotated", { oldFilename, newFilename });
});

errorRotateFileTransport.on("rotate", (oldFilename, newFilename) => {
  logger.info("Error log file rotated", { oldFilename, newFilename });
});

// Logger utility class with additional methods
export class Logger {
  static info(message: string, meta?: any) {
    logger.info(message, meta);
  }

  static error(message: string, error?: Error | any) {
    if (error instanceof Error) {
      logger.error(message, {
        error: error.message,
        stack: error.stack,
        ...error,
      });
    } else {
      logger.error(message, error);
    }
  }

  static warn(message: string, meta?: any) {
    logger.warn(message, meta);
  }

  static debug(message: string, meta?: any) {
    logger.debug(message, meta);
  }

  static verbose(message: string, meta?: any) {
    logger.verbose(message, meta);
  }

  // HTTP request logging
  static httpRequest(req: any, res: any, responseTime?: number) {
    logger.info("HTTP Request", {
      method: req.method,
      url: req.url,
      userAgent: req.get("User-Agent"),
      ip: req.ip,
      statusCode: res.statusCode,
      responseTime: responseTime ? `${responseTime}ms` : undefined,
    });
  }

  // Database operation logging
  static dbOperation(operation: string, collection?: string, duration?: number) {
    logger.info("Database Operation", {
      operation,
      collection,
      duration: duration ? `${duration}ms` : undefined,
    });
  }

  // Authentication logging
  static auth(event: string, userId?: string, email?: string) {
    logger.info("Authentication Event", {
      event,
      userId,
      email,
    });
  }

  // File operation logging
  static fileOperation(operation: string, filename?: string, size?: number) {
    logger.info("File Operation", {
      operation,
      filename,
      size: size ? `${size} bytes` : undefined,
    });
  }

  // Performance logging
  static performance(operation: string, duration: number, meta?: any) {
    const level = duration > 1000 ? "warn" : "info";
    logger.log(level, "Performance Metric", {
      operation,
      duration: `${duration}ms`,
      ...meta,
    });
  }
}
