/**
 * 404 Not Found Middleware
 * 
 * Handles requests to non-existent routes.
 * Returns a consistent 404 response with helpful information.
 */

import { Request, Response } from 'express';
import { NotFoundError } from './errorHandler.js';

/**
 * 404 Not Found handler
 * 
 * This middleware should be mounted after all routes.
 * If a request reaches this middleware, it means no route matched.
 */
export const notFound = (req: Request, res: Response) => {
  const error = new NotFoundError(
    `Route ${req.originalUrl} not found`
  );

  // Log the 404 for monitoring
  console.log(`⚠️  404 - ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    success: false,
    error: {
      message: error.message,
      hint: 'Please check the API documentation for available endpoints',
      availableEndpoints: {
        health: 'GET /api/health',
        admissions: 'POST /api/admissions',
        contact: 'POST /api/contact',
        admin: 'POST /api/admin/login',
        gallery: 'GET /api/gallery',
      },
    },
  });
};
