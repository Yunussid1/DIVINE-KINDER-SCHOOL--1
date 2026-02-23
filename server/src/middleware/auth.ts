/**
 * Authentication Middleware
 * 
 * Protects routes by verifying JWT tokens.
 * Attaches the authenticated admin user to the request object.
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Admin, { IAdmin } from '../models/Admin.js';
import { UnauthorizedError, ForbiddenError } from './errorHandler.js';

/**
 * JWT payload interface
 */
interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

/**
 * Extended Request interface with admin user
 */
export interface AuthRequest extends Request {
  admin?: IAdmin;
}

/**
 * JWT Secret from environment variables
 */
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';

/**
 * Authentication middleware
 * 
 * Verifies the JWT token from the Authorization header.
 * If valid, fetches the admin user and attaches it to the request.
 * 
 * Usage:
 * router.get('/protected', authenticate, handler);
 */
export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided. Please include Authorization header with Bearer token.');
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    // Find admin user (exclude password)
    const admin = await Admin.findById(decoded.id).select('-password');

    if (!admin) {
      throw new UnauthorizedError('Admin user not found. Token may be invalid.');
    }

    // Check if admin is active
    if (!admin.isActive) {
      throw new ForbiddenError('Your account has been deactivated. Please contact the administrator.');
    }

    // Attach admin to request
    req.admin = admin;

    next();
  } catch (error: any) {
    if (error.name === 'JsonWebTokenError') {
      next(new UnauthorizedError('Invalid token. Please login again.'));
    } else if (error.name === 'TokenExpiredError') {
      next(new UnauthorizedError('Token has expired. Please login again.'));
    } else {
      next(error);
    }
  }
};

/**
 * Authorization middleware
 * 
 * Checks if the authenticated user has the required role(s).
 * Must be used after authenticate middleware.
 * 
 * Usage:
 * router.delete('/users/:id', authenticate, authorize(['super-admin']), handler);
 */
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.admin) {
      return next(new UnauthorizedError('Not authenticated'));
    }

    if (!roles.includes(req.admin.role)) {
      return next(
        new ForbiddenError(
          `You do not have permission to perform this action. Required roles: ${roles.join(', ')}`
        )
      );
    }

    next();
  };
};

/**
 * Optional authentication middleware
 * 
 * Similar to authenticate, but doesn't fail if no token is provided.
 * Useful for routes that have different behavior for authenticated vs unauthenticated users.
 */
export const optionalAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      const admin = await Admin.findById(decoded.id).select('-password');
      
      if (admin && admin.isActive) {
        req.admin = admin;
      }
    }
    
    next();
  } catch (error) {
    // Silently fail - authentication is optional
    next();
  }
};
