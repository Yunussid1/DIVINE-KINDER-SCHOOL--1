/**
 * API Service for Divine Kinder Play School
 * 
 * Handles all HTTP requests to the backend API.
 * Uses Axios for request management with proper error handling.
 */

import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import type { ApiResponse, AdmissionFormData, ContactFormData, PaginatedResponse, GalleryImage } from '../types';

// API Base URL - change this for production
const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Request interceptor - add auth token if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle token expiration
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

/**
 * Generic API request handler
 */
const request = async <T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> => {
  try {
    const response = await apiClient(config);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const apiError = error.response?.data as ApiResponse<T>;
      throw new Error(apiError?.error?.message || 'An error occurred');
    }
    throw error;
  }
};

// ============================================
// Admission API Endpoints
// ============================================

/**
 * Submit admission enquiry
 */
export const submitAdmission = async (data: AdmissionFormData): Promise<ApiResponse<any>> => {
  return request({
    method: 'POST',
    url: '/admissions',
    data,
  });
};

/**
 * Get all admissions (admin only)
 */
export const getAdmissions = async (
  page = 1,
  limit = 20,
  filters?: Record<string, string>
): Promise<ApiResponse<PaginatedResponse<any>>> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...filters,
  });
  
  return request({
    method: 'GET',
    url: `/admissions?${params}`,
  });
};

/**
 * Update admission status (admin only)
 */
export const updateAdmissionStatus = async (
  id: string,
  status: string,
  notes?: string
): Promise<ApiResponse<any>> => {
  return request({
    method: 'PATCH',
    url: `/admissions/${id}/status`,
    data: { status, notes },
  });
};

// ============================================
// Contact API Endpoints
// ============================================

/**
 * Submit contact form
 */
export const submitContact = async (data: ContactFormData): Promise<ApiResponse<any>> => {
  return request({
    method: 'POST',
    url: '/contact',
    data,
  });
};

/**
 * Get all contact messages (admin only)
 */
export const getContactMessages = async (
  page = 1,
  limit = 20,
  filters?: Record<string, string>
): Promise<ApiResponse<PaginatedResponse<any>>> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...filters,
  });
  
  return request({
    method: 'GET',
    url: `/contact?${params}`,
  });
};

/**
 * Mark contact message as read (admin only)
 */
export const markContactAsRead = async (id: string): Promise<ApiResponse<any>> => {
  return request({
    method: 'PATCH',
    url: `/contact/${id}/read`,
  });
};

// ============================================
// Gallery API Endpoints
// ============================================

/**
 * Get all gallery images
 */
export const getGalleryImages = async (
  category?: string,
  limit?: number
): Promise<ApiResponse<GalleryImage[]>> => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (limit) params.append('limit', limit.toString());
  
  return request({
    method: 'GET',
    url: `/gallery${params.toString() ? `?${params}` : ''}`,
  });
};

/**
 * Get featured gallery images
 */
export const getFeaturedGallery = async (limit = 6): Promise<ApiResponse<GalleryImage[]>> => {
  return request({
    method: 'GET',
    url: `/gallery/featured?limit=${limit}`,
  });
};

/**
 * Upload gallery image (admin only)
 */
export const uploadGalleryImage = async (data: FormData): Promise<ApiResponse<any>> => {
  return request({
    method: 'POST',
    url: '/gallery',
    data,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

/**
 * Delete gallery image (admin only)
 */
export const deleteGalleryImage = async (id: string): Promise<ApiResponse<any>> => {
  return request({
    method: 'DELETE',
    url: `/gallery/${id}`,
  });
};

// ============================================
// Admin API Endpoints
// ============================================

/**
 * Admin login
 */
export const adminLogin = async (email: string, password: string): Promise<ApiResponse<{ token: string; admin: any }>> => {
  return request({
    method: 'POST',
    url: '/admin/login',
    data: { email, password },
  });
};

/**
 * Get current admin profile
 */
export const getAdminProfile = async (): Promise<ApiResponse<any>> => {
  return request({
    method: 'GET',
    url: '/admin/profile',
  });
};

/**
 * Logout admin
 */
export const adminLogout = (): void => {
  localStorage.removeItem('adminToken');
};

/**
 * Check if admin is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('adminToken');
};

export default apiClient;
