import { Request, Response } from "express";
import { AuthUtils } from "@repo/utils/auth";
import { logger } from "../services/logger";

export interface Context {
  req: Request;
  res: Response;
  user?: {
    userId: string;
    email: string;
  };
}

export const createContext = ({ req, res }: { req: Request; res: Response }): Context => {
  // Try to get user from JWT token
  let user: Context["user"] = undefined;

  try {
    const token = AuthUtils.extractTokenFromHeader(req.headers.authorization);
    if (token) {
      const payload = AuthUtils.verifyToken(token);
      user = payload;
    }
  } catch (error) {
    // Token is invalid, but we don't throw here - let procedures handle auth
    logger.debug("Invalid token in context creation:", error);
  }

  return {
    req,
    res,
    user,
  };
};
