/**
 * Global Error Handler Middleware
 * 
 * Handles all errors in the application and returns consistent error responses.
 * Supports custom error classes and provides detailed error information in development.
 */

import { Request, Response, NextFunction } from 'express';

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  statusCode: number;
  isOperational: boolean;
  data?: any;

  constructor(
    message: string,
    statusCode: number = 500,
    isOperational: boolean = true,
    data?: any
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.data = data;
    
    // Capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Bad Request Error (400)
 */
export class BadRequestError extends ApiError {
  constructor(message: string = 'Bad Request', data?: any) {
    super(message, 400, true, data);
  }
}

/**
 * Unauthorized Error (401)
 */
export class UnauthorizedError extends ApiError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, true);
  }
}

/**
 * Forbidden Error (403)
 */
export class ForbiddenError extends ApiError {
  constructor(message: string = 'Forbidden') {
    super(message, 403, true);
  }
}

/**
 * Not Found Error (404)
 */
export class NotFoundError extends ApiError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, true);
  }
}

/**
 * Conflict Error (409)
 */
export class ConflictError extends ApiError {
  constructor(message: string = 'Resource already exists') {
    super(message, 409, true);
  }
}

/**
 * Validation Error (422)
 */
export class ValidationError extends ApiError {
  constructor(message: string = 'Validation failed', data?: any) {
    super(message, 422, true, data);
  }
}

/**
 * Internal Server Error (500)
 */
export class InternalError extends ApiError {
  constructor(message: string = 'Internal server error') {
    super(message, 500, false);
  }
}

/**
 * Global error handler middleware
 * 
 * Handles all types of errors:
 * - Custom ApiError instances
 * - Mongoose validation errors
 * - Mongoose duplicate key errors
 * - JWT errors
 * - Generic errors
 */
export const errorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = err.message || 'Internal server error';
  let data = undefined;
  let isOperational = true;

  // Handle custom ApiError
  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    data = err.data;
    isOperational = err.isOperational;
  }
  // Handle Mongoose validation errors
  else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error';
    
    // Extract validation error messages
    const errors: Record<string, string> = {};
    const mongooseError = err as any;
    
    Object.keys(mongooseError.errors).forEach((key) => {
      errors[key] = mongooseError.errors[key].message;
    });
    
    data = { errors };
  }
  // Handle Mongoose duplicate key errors
  else if (err.name === 'MongoServerError' && (err as any).code === 11000) {
    statusCode = 409;
    message = 'Duplicate field value entered';
    
    // Extract the duplicate field
    const mongooseError = err as any;
    const field = Object.keys(mongooseError.keyValue)[0];
    data = { field, message: `A record with this ${field} already exists` };
  }
  // Handle Mongoose cast errors (invalid ObjectId)
  else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
    data = { field: (err as any).path };
  }
  // Handle JWT errors
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
    isOperational = true;
  }
  // Handle JWT expired error
  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
    isOperational = true;
  }

  // Log error for debugging (in production, use a logging service)
  if (!isOperational || process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', {
      message,
      statusCode,
      stack: err.stack,
      path: req.path,
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(data && { data }),
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};

/**
 * Async handler wrapper
 * 
 * Wraps async route handlers to catch errors and pass them to the error handler.
 * This eliminates the need for try-catch blocks in every route handler.
 * 
 * Usage:
 * router.get('/route', asyncHandler(async (req, res) => { ... }));
 */
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
