import { z } from "zod";

/**
 * User creation schema for input validation
 */
export const UserCreationSchema = z.object({
  name: z.string().min(1, "Name is required").describe("User's full name"),
  email: z
    .string()
    .email("Invalid email format")
    .describe("User's email address"),
  address: z
    .string()
    .min(1, "Address is required")
    .describe("User's physical address"),
  phone: z.string().min(1, "Phone is required").describe("User's phone number"),
});

/**
 * User update schema for partial updates
 */
export const UserUpdateSchema = UserCreationSchema.partial();

/**
 * Type definitions derived from Zod schemas
 */
export type UserCreationParams = z.infer<typeof UserCreationSchema>;
export type UserUpdateParams = z.infer<typeof UserUpdateSchema>;

/**
 * Complete user interface
 */
export interface User {
  /** Unique user identifier */
  id: string;
  /** User's full name */
  name: string;
  /** User's email address */
  email: string;
  /** User's physical address */
  address: string;
  /** User's phone number */
  phone: string;
  /** When the user was created */
  createdAt: Date;
  /** When the user was last updated */
  updatedAt?: Date;
}

/**
 * Database operation result types
 */
export type DatabaseResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: string;
    };

/**
 * Common error types for better error handling
 */
export class UserNotFoundError extends Error {
  constructor(userId: string) {
    super(`User with ID ${userId} not found`);
    this.name = "UserNotFoundError";
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class DatabaseError extends Error {
  constructor(message: string) {
    super(`Database error: ${message}`);
    this.name = "DatabaseError";
  }
}

/**
 * MCP Tool result content types
 */
export interface ToolResultContent {
  type: "text" | "image" | "resource";
  text?: string;
  data?: string;
  mimeType?: string;
}

/**
 * MCP Server configuration interface
 */
export interface ServerConfig {
  name: string;
  version: string;
  description?: string;
}

/**
 * User service interface for dependency injection
 */
export interface UserService {
  createUser(userData: UserCreationParams): Promise<User>;
  updateUser(id: string, userData: UserUpdateParams): Promise<User>;
  deleteUser(id: string): Promise<void>;
  getUserById(id: string): Promise<User | null>;
  getAllUsers(): Promise<User[]>;
}
