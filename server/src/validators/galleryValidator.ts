/**
 * Gallery Image Validation Schemas
 * 
 * Zod schemas for validating gallery image requests.
 * Ensures proper image metadata and categorization.
 */

import { z } from 'zod';

/**
 * Valid gallery categories
 */
export const VALID_CATEGORIES = [
  'Events',
  'Activities',
  'Classroom',
  'Facilities',
  'Sports',
  'Arts',
  'Other',
] as const;

/**
 * Schema for creating a new gallery image
 * 
 * Validates image metadata when uploading new images.
 */
export const createGallerySchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  
  description: z
    .string()
    .max(1000, 'Description cannot exceed 1000 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  
  imageUrl: z
    .string()
    .url('Please provide a valid image URL')
    .trim(),
  
  thumbnailUrl: z
    .string()
    .url('Please provide a valid thumbnail URL')
    .trim()
    .optional()
    .or(z.literal('')),
  
  category: z
    .enum(VALID_CATEGORIES, {
      errorMap: () => ({ message: 'Please select a valid category' }),
    }),
  
  tags: z
    .array(z.string().max(50))
    .max(10, 'Maximum 10 tags allowed')
    .default([]),
  
  displayOrder: z
    .number()
    .int()
    .min(0, 'Display order must be a positive number')
    .default(0),
  
  isFeatured: z
    .boolean()
    .default(false),
  
  isActive: z
    .boolean()
    .default(true),
  
  fileSize: z
    .number()
    .min(1, 'File size must be greater than 0')
    .max(10 * 1024 * 1024, 'File size cannot exceed 10MB'), // 10MB limit
  
  dimensions: z
    .object({
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
  
  altText: z
    .string()
    .min(3, 'Alt text must be at least 3 characters')
    .max(200, 'Alt text cannot exceed 200 characters')
    .trim(),
});

/**
 * Schema for updating a gallery image
 */
export const updateGallerySchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim()
    .optional(),
  
  description: z
    .string()
    .max(1000, 'Description cannot exceed 1000 characters')
    .trim()
    .optional(),
  
  imageUrl: z
    .string()
    .url('Please provide a valid image URL')
    .trim()
    .optional(),
  
  thumbnailUrl: z
    .string()
    .url('Please provide a valid thumbnail URL')
    .trim()
    .optional()
    .or(z.literal('')),
  
  category: z
    .enum(VALID_CATEGORIES)
    .optional(),
  
  tags: z
    .array(z.string().max(50))
    .max(10, 'Maximum 10 tags allowed')
    .optional(),
  
  displayOrder: z
    .number()
    .int()
    .min(0, 'Display order must be a positive number')
    .optional(),
  
  isFeatured: z
    .boolean()
    .optional(),
  
  isActive: z
    .boolean()
    .optional(),
  
  altText: z
    .string()
    .min(3, 'Alt text must be at least 3 characters')
    .max(200, 'Alt text cannot exceed 200 characters')
    .trim()
    .optional(),
});

/**
 * Schema for gallery query parameters
 */
export const galleryQuerySchema = z.object({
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
  
  category: z
    .enum(VALID_CATEGORIES)
    .optional(),
  
  isFeatured: z
    .string()
    .transform((val) => val === 'true')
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
    .enum(['displayOrder', 'createdAt', 'title', 'category'])
    .default('displayOrder'),
  
  sortOrder: z
    .enum(['asc', 'desc'])
    .default('asc'),
});

/**
 * Schema for bulk update of gallery images
 */
export const bulkUpdateGallerySchema = z.object({
  ids: z
    .array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid image ID'))
    .min(1, 'At least one ID is required')
    .max(100, 'Maximum 100 IDs allowed'),
  
  isActive: z
    .boolean()
    .optional(),
  
  isFeatured: z
    .boolean()
    .optional(),
  
  category: z
    .enum(VALID_CATEGORIES)
    .optional(),
});

/**
 * Type exports for use in controllers
 */
export type CreateGalleryInput = z.infer<typeof createGallerySchema>;
export type UpdateGalleryInput = z.infer<typeof updateGallerySchema>;
export type GalleryQueryInput = z.infer<typeof galleryQuerySchema>;
export type BulkUpdateGalleryInput = z.infer<typeof bulkUpdateGallerySchema>;
