/**
 * Common API Types and Interfaces
 */

// Generic API Response wrapper
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  timestamp?: string;
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Error response
export interface ErrorResponse {
  error: {
    message: string;
    code?: string;
    details?: any;
    stack?: string;
  };
  status: number;
  timestamp: string;
}

// Request states
export interface RequestState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Filter and sort params
export interface QueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  [key: string]: any;
}

// Example domain types (customize based on your API)
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin' | 'moderator';
  createdAt: string;
  updatedAt: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  category: string;
  location?: string;
  imageUrl?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

// Add more domain types as needed
