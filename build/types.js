"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseError = exports.ValidationError = exports.UserNotFoundError = exports.UserUpdateSchema = exports.UserCreationSchema = void 0;
const zod_1 = require("zod");
/**
 * User creation schema for input validation
 */
exports.UserCreationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Name is required").describe("User's full name"),
    email: zod_1.z
        .string()
        .email("Invalid email format")
        .describe("User's email address"),
    address: zod_1.z
        .string()
        .min(1, "Address is required")
        .describe("User's physical address"),
    phone: zod_1.z.string().min(1, "Phone is required").describe("User's phone number"),
});
/**
 * User update schema for partial updates
 */
exports.UserUpdateSchema = exports.UserCreationSchema.partial();
/**
 * Common error types for better error handling
 */
class UserNotFoundError extends Error {
    constructor(userId) {
        super(`User with ID ${userId} not found`);
        this.name = "UserNotFoundError";
    }
}
exports.UserNotFoundError = UserNotFoundError;
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
exports.ValidationError = ValidationError;
class DatabaseError extends Error {
    constructor(message) {
        super(`Database error: ${message}`);
        this.name = "DatabaseError";
    }
}
exports.DatabaseError = DatabaseError;
