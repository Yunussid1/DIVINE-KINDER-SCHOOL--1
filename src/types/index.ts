/**
 * Type definitions for Divine Kinder Play School
 */

// Admission Enquiry Types
export interface AdmissionFormData {
  childName: string;
  childAge: number;
  childGender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  alternatePhone?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  interestedGrade: string;
  academicYear: string;
  previousSchool?: string;
  howDidYouHear: 'Website' | 'Social Media' | 'Reference' | 'Walk-in' | 'Advertisement' | 'Other';
  referenceName?: string;
  siblingsInSchool: boolean;
  siblingNames?: string[];
  specialNeeds?: string;
  message?: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Gallery Image Types
export interface GalleryImage {
  _id: string;
  title: string;
  description?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  category: 'Events' | 'Activities' | 'Classroom' | 'Facilities' | 'Sports' | 'Arts' | 'Other';
  tags: string[];
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  altText: string;
  createdAt: string;
}

// Navigation Types
export interface NavItem {
  label: string;
  path: string;
  icon?: string;
}

// Feature/Highlight Types
export interface SchoolFeature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

// Curriculum Subject Types
export interface Subject {
  name: string;
  description: string;
  icon: string;
  color: string;
}

// Testimonial Types
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    data?: any;
  };
}

// Pagination Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
