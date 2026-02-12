// Centralized data layer
// This file exports all mock data and functions
// When replacing with real APIs, only this layer needs to change

export * from './users.data';
export * from './plants.data';
export * from './transactions.data';

// API simulation helpers
export const simulateApiDelay = (ms: number = 500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Simulate API response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export const createApiResponse = <T>(data: T, success: boolean = true, message?: string): ApiResponse<T> => {
  return {
    data,
    success,
    message,
  };
};

export const createErrorResponse = <T>(error: string): ApiResponse<T> => {
  return {
    data: null as T,
    success: false,
    error,
  };
};
