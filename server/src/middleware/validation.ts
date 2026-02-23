/**
 * Validation Middleware using Zod
 * 
 * Provides request validation using Zod schemas.
 * Validates request body, query parameters, and URL parameters.
 */

import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ValidationError } from './errorHandler.js';

/**
 * Validation options interface
 */
interface ValidationOptions {
  /** Validate request body */
  body?: ZodSchema;
  /** Validate query parameters */
  query?: ZodSchema;
  /** Validate URL parameters */
  params?: ZodSchema;
}

/**
 * Validation middleware factory
 * 
 * Creates middleware that validates requests against Zod schemas.
 * Returns detailed validation errors if validation fails.
 * 
 * Usage:
 * router.post('/admissions', 
 *   validate({
 *     body: admissionSchema
 *   }), 
 *   handler
 * );
 */
export const validate = (options: ValidationOptions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate body if schema provided
      if (options.body) {
        req.body = options.body.parse(req.body);
      }

      // Validate query parameters if schema provided
      if (options.query) {
        req.query = options.query.parse(req.query);
      }

      // Validate URL parameters if schema provided
      if (options.params) {
        req.params = options.params.parse(req.params);
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Format validation errors
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
          code: err.code,
        }));

        next(new ValidationError('Validation failed', { errors }));
      } else {
        next(error);
      }
    }
  };
};

/**
 * Sanitize string input
 * 
 * Removes HTML tags and trims whitespace.
 * Useful for preventing XSS attacks.
 */
export const sanitizeString = (str: string): string => {
  if (!str) return str;
  
  return str
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .trim();
};

/**
 * Sanitize object properties
 * 
 * Recursively sanitizes all string properties in an object.
 */
export const sanitizeObject = <T extends Record<string, any>>(obj: T): T => {
  const sanitized: any = {};
  
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      sanitized[key] = sanitizeObject(value);
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map((item) =>
        typeof item === 'string' ? sanitizeString(item) : item
      );
    } else {
      sanitized[key] = value;
    }
  }
  
  return sanitized as T;
};

/**
 * Rate limiting helper
 * 
 * Tracks request counts per IP address.
 * Note: For production, use express-rate-limit middleware instead.
 */
const requestCounts = new Map<string, { count: number; resetTime: number }>();

export const checkRateLimit = (
  windowMs: number = 15 * 60 * 1000, // 15 minutes
  maxRequests: number = 100
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    
    const record = requestCounts.get(ip);
    
    if (!record || now > record.resetTime) {
      // Create new record
      requestCounts.set(ip, {
        count: 1,
        resetTime: now + windowMs,
      });
      next();
    } else if (record.count >= maxRequests) {
      // Rate limit exceeded
      res.setHeader('Retry-After', Math.ceil((record.resetTime - now) / 1000));
      res.status(429).json({
        success: false,
        error: {
          message: 'Too many requests. Please try again later.',
          retryAfter: Math.ceil((record.resetTime - now) / 1000),
        },
      });
    } else {
      // Increment count
      record.count++;
      next();
    }
  };
};
