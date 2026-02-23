/**
 * Admin Authentication Validation Schemas
 * 
 * Zod schemas for validating admin login and user management requests.
 * Ensures secure authentication and proper user management.
 */

import { z } from 'zod';

/**
 * Valid admin roles
 */
export const VALID_ROLES = ['super-admin', 'admin', 'staff'] as const;

/**
 * Schema for admin login
 * 
 * Validates email and password for authentication.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters'),
});

/**
 * Schema for creating a new admin user (super-admin only)
 */
export const createAdminSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .trim(),
  
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
  
  role: z
    .enum(VALID_ROLES, {
      errorMap: () => ({ message: 'Please select a valid role' }),
    })
    .default('admin'),
});

/**
 * Schema for updating admin user (super-admin only)
 */
export const updateAdminSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .trim()
    .optional(),
  
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim()
    .optional(),
  
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .optional(),
  
  role: z
    .enum(VALID_ROLES)
    .optional(),
  
  isActive: z
    .boolean()
    .optional(),
});

/**
 * Schema for admin to update their own profile
 */
export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .trim()
    .optional(),
  
  currentPassword: z
    .string()
    .min(1, 'Current password is required to change password')
    .optional(),
  
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .optional(),
});

/**
 * Schema for admin query parameters
 */
export const adminQuerySchema = z.object({
  page: z
    .string()
    .regex(/^\d+$/)
    .transform((val) => parseInt(val, 10))
    .default('1'),
  
  limit: z
    .string()
    .regex(/^\d+$/)
    .transform((val) => parseInt(val, 10))
    .default('20'),
  
  role: z
    .enum(VALID_ROLES)
    .optional(),
  
  isActive: z
    .string()
    .transform((val) => val === 'true')
    .optional(),
  
  search: z
    .string()
    .max(100)
    .optional(),
  
  sortBy: z
    .enum(['createdAt', 'name', 'email', 'lastLogin'])
    .default('createdAt'),
  
  sortOrder: z
    .enum(['asc', 'desc'])
    .default('desc'),
});

/**
 * Schema for password reset request
 */
export const passwordResetRequestSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
});

/**
 * Schema for password reset confirmation
 */
export const passwordResetConfirmSchema = z.object({
  token: z
    .string()
    .min(1, 'Reset token is required'),
  
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
});

/**
 * Type exports for use in controllers
 */
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateAdminInput = z.infer<typeof updateAdminSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type AdminQueryInput = z.infer<typeof adminQuerySchema>;
export type PasswordResetRequestInput = z.infer<typeof passwordResetRequestSchema>;
export type PasswordResetConfirmInput = z.infer<typeof passwordResetConfirmSchema>;
