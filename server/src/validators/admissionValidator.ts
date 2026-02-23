/**
 * Admission Enquiry Validation Schemas
 * 
 * Zod schemas for validating admission enquiry requests.
 * Used in route handlers to ensure data integrity.
 */

import { z } from 'zod';

/**
 * Valid grade options for admission
 */
export const VALID_GRADES = [
  'Play Group',
  'Nursery',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
] as const;

/**
 * Valid sources for how parents heard about the school
 */
export const VALID_SOURCES = [
  'Website',
  'Social Media',
  'Reference',
  'Walk-in',
  'Advertisement',
  'Other',
] as const;

/**
 * Valid admission statuses
 */
export const VALID_STATUSES = [
  'New',
  'Contacted',
  'Visit Scheduled',
  'Admitted',
  'Not Interested',
  'Follow-up Required',
] as const;

/**
 * Schema for creating a new admission enquiry
 * 
 * This is the main schema used when parents submit the admission form.
 * All fields are validated for type, format, and business rules.
 */
export const createAdmissionSchema = z.object({
  // Child Information
  childName: z
    .string()
    .min(2, 'Child name must be at least 2 characters')
    .max(100, 'Child name cannot exceed 100 characters')
    .trim(),
  
  childAge: z
    .number()
    .min(2, 'Child must be at least 2 years old')
    .max(15, 'Child cannot be older than 15 years'),
  
  childGender: z
    .enum(['Male', 'Female', 'Other'], {
      errorMap: () => ({ message: 'Please select a valid gender' }),
    }),
  
  dateOfBirth: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), 'Invalid date format')
    .transform((val) => new Date(val))
    .refine(
      (date) => {
        const today = new Date();
        const age = today.getFullYear() - date.getFullYear();
        return age >= 2 && age <= 15;
      },
      'Child must be between 2 and 15 years old'
    ),
  
  // Parent/Guardian Information
  parentName: z
    .string()
    .min(2, 'Parent name must be at least 2 characters')
    .max(100, 'Parent name cannot exceed 100 characters')
    .trim(),
  
  parentEmail: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  
  parentPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number'),
  
  alternatePhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number')
    .optional()
    .or(z.literal('')),
  
  address: z
    .string()
    .min(10, 'Please provide a complete address')
    .max(500, 'Address cannot exceed 500 characters')
    .trim(),
  
  city: z
    .string()
    .min(2, 'Please provide city name')
    .max(100, 'City name cannot exceed 100 characters')
    .trim(),
  
  state: z
    .string()
    .min(2, 'Please provide state name')
    .max(100, 'State name cannot exceed 100 characters')
    .trim()
    .default('Uttar Pradesh'),
  
  pincode: z
    .string()
    .regex(/^\d{6}$/, 'Please provide a valid 6-digit pincode'),
  
  // Admission Details
  interestedGrade: z
    .enum(VALID_GRADES, {
      errorMap: () => ({ message: 'Please select a valid grade' }),
    }),
  
  academicYear: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Academic year must be in format YYYY-YY (e.g., 2025-26)'),
  
  previousSchool: z
    .string()
    .max(200, 'Previous school name cannot exceed 200 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  
  howDidYouHear: z
    .enum(VALID_SOURCES, {
      errorMap: () => ({ message: 'Please select a valid source' }),
    }),
  
  referenceName: z
    .string()
    .max(100, 'Reference name cannot exceed 100 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  
  // Additional Information
  siblingsInSchool: z
    .boolean()
    .default(false),
  
  siblingNames: z
    .array(z.string().max(100))
    .max(5, 'Maximum 5 sibling names allowed')
    .default([]),
  
  specialNeeds: z
    .string()
    .max(500, 'Special needs description cannot exceed 500 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  
  message: z
    .string()
    .max(1000, 'Message cannot exceed 1000 characters')
    .trim()
    .optional()
    .or(z.literal('')),
});

/**
 * Schema for updating admission status (admin only)
 */
export const updateAdmissionStatusSchema = z.object({
  status: z
    .enum(VALID_STATUSES, {
      errorMap: () => ({ message: 'Please select a valid status' }),
    }),
  
  notes: z
    .string()
    .max(2000, 'Notes cannot exceed 2000 characters')
    .trim()
    .optional(),
  
  assignedTo: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid admin ID')
    .optional(),
});

/**
 * Schema for updating admission enquiry (admin only)
 */
export const updateAdmissionSchema = z.object({
  status: z
    .enum(VALID_STATUSES)
    .optional(),
  
  notes: z
    .string()
    .max(2000)
    .trim()
    .optional(),
  
  assignedTo: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .optional(),
  
  parentPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/)
    .optional(),
  
  alternatePhone: z
    .string()
    .regex(/^[6-9]\d{9}$/)
    .optional()
    .or(z.literal('')),
  
  message: z
    .string()
    .max(1000)
    .trim()
    .optional(),
});

/**
 * Schema for admission query parameters
 */
export const admissionQuerySchema = z.object({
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
  
  status: z
    .enum(VALID_STATUSES)
    .optional(),
  
  grade: z
    .enum(VALID_GRADES)
    .optional(),
  
  academicYear: z
    .string()
    .regex(/^\d{4}-\d{2}$/)
    .optional(),
  
  search: z
    .string()
    .max(100)
    .optional(),
  
  sortBy: z
    .enum(['createdAt', 'childName', 'status', 'academicYear'])
    .default('createdAt'),
  
  sortOrder: z
    .enum(['asc', 'desc'])
    .default('desc'),
});

/**
 * Type exports for use in controllers
 */
export type CreateAdmissionInput = z.infer<typeof createAdmissionSchema>;
export type UpdateAdmissionStatusInput = z.infer<typeof updateAdmissionStatusSchema>;
export type UpdateAdmissionInput = z.infer<typeof updateAdmissionSchema>;
export type AdmissionQueryInput = z.infer<typeof admissionQuerySchema>;
