import { Request, Response, NextFunction } from "express";
import { AuthUtils } from "@repo/utils/auth";
import { logger } from "../services/logger";

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = AuthUtils.extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const payload = AuthUtils.verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    logger.error("Auth middleware error:", error);
    return res.status(401).json({ error: "Invalid token" });
  }
};
