/**
 * Contact Form Validation Schemas
 * 
 * Zod schemas for validating contact form requests.
 * Ensures data integrity and prevents spam.
 */

import { z } from 'zod';

/**
 * Schema for creating a new contact message
 * 
 * This is the main schema used when visitors submit the contact form.
 * All fields are validated for type, format, and reasonable length.
 */
export const createContactSchema = z.object({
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
  
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number')
    .optional()
    .or(z.literal('')),
  
  subject: z
    .string()
    .min(3, 'Subject must be at least 3 characters')
    .max(200, 'Subject cannot exceed 200 characters')
    .trim(),
  
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message cannot exceed 2000 characters')
    .trim(),
});

/**
 * Schema for updating contact message (admin only)
 */
export const updateContactSchema = z.object({
  isRead: z
    .boolean()
    .optional(),
  
  isReplied: z
    .boolean()
    .optional(),
  
  adminNotes: z
    .string()
    .max(1000, 'Admin notes cannot exceed 1000 characters')
    .trim()
    .optional(),
});

/**
 * Schema for contact query parameters
 */
export const contactQuerySchema = z.object({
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
  
  isRead: z
    .string()
    .transform((val) => val === 'true')
    .optional(),
  
  isReplied: z
    .string()
    .transform((val) => val === 'true')
    .optional(),
  
  search: z
    .string()
    .max(100)
    .optional(),
  
  sortBy: z
    .enum(['createdAt', 'name', 'email', 'subject'])
    .default('createdAt'),
  
  sortOrder: z
    .enum(['asc', 'desc'])
    .default('desc'),
});

/**
 * Schema for bulk update of contact messages
 */
export const bulkUpdateContactSchema = z.object({
  ids: z
    .array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid message ID'))
    .min(1, 'At least one ID is required')
    .max(100, 'Maximum 100 IDs allowed'),
  
  isRead: z
    .boolean()
    .optional(),
  
  isReplied: z
    .boolean()
    .optional(),
});

/**
 * Type exports for use in controllers
 */
export type CreateContactInput = z.infer<typeof createContactSchema>;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;
export type ContactQueryInput = z.infer<typeof contactQuerySchema>;
export type BulkUpdateContactInput = z.infer<typeof bulkUpdateContactSchema>;
