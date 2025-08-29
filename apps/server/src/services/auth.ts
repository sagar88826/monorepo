import { TRPCError } from "@trpc/server";
import { AuthUtils } from "@repo/utils/auth";
import { User, IUser } from "../db/models/User";
import { logger } from "./logger";

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}

export class AuthService {
  static async login(input: LoginInput): Promise<AuthResponse> {
    try {
      // Find user by email
      const user = await User.findOne({ email: input.email });
      if (!user) {
        logger.warn(`Login attempt with non-existent email: ${input.email}`);
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid credentials",
        });
      }

      // Verify password
      const isValidPassword = await AuthUtils.comparePassword(input.password, user.password);
      if (!isValidPassword) {
        logger.warn(`Invalid password attempt for user: ${input.email}`);
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid credentials",
        });
      }

      // Generate JWT token
      const token = AuthUtils.generateToken({
        userId: user._id.toString(),
        email: user.email,
      });

      logger.info(`User logged in successfully: ${user.email}`);

      return {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        },
        token,
      };
    } catch (error) {
      if (error instanceof TRPCError) {
        throw error;
      }
      logger.error("Login error:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Login failed",
      });
    }
  }

  static async register(input: RegisterInput): Promise<AuthResponse> {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email: input.email });
      if (existingUser) {
        logger.warn(`Registration attempt with existing email: ${input.email}`);
        throw new TRPCError({
          code: "CONFLICT",
          message: "User with this email already exists",
        });
      }

      // Hash password
      const hashedPassword = await AuthUtils.hashPassword(input.password);

      // Create new user
      const newUser = await User.create({
        name: input.name,
        email: input.email,
        password: hashedPassword,
      });

      // Generate JWT token
      const token = AuthUtils.generateToken({
        userId: newUser._id.toString(),
        email: newUser.email,
      });

      logger.info(`User registered successfully: ${newUser.email}`);

      return {
        user: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
        },
        token,
      };
    } catch (error) {
      if (error instanceof TRPCError) {
        throw error;
      }
      logger.error("Registration error:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Registration failed",
      });
    }
  }

  static async getCurrentUser(userId: string) {
    try {
      const user = await User.findById(userId).select("-password");
      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "User not found",
        });
      }

      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      };
    } catch (error) {
      if (error instanceof TRPCError) {
        throw error;
      }
      logger.error("Get current user error:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to get user",
      });
    }
  }
}
