// utils/axiosConfig.js
import axios from 'axios';

/**
 * Axios instance configuration
 * 
 * Features:
 * - Request timeout
 * - Error handling
 * - Cancel token support
 * - Base URL configuration
 */
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8081/api',
  timeout: 10000, // 10 second timeout
});

/**
 * Request interceptor
 * Add authorization token if available
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response interceptor
 * Handle common error scenarios
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't log cancelled requests
    if (error.message === 'Request cancelled') {
      return Promise.reject(error);
    }

    // Handle different error types
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('jwtToken');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      // Forbidden
      console.error('Access forbidden');
    } else if (error.response?.status === 404) {
      // Not found
      console.error('Resource not found');
    } else if (error.response?.status >= 500) {
      // Server error
      console.error('Server error:', error.response.status);
    }

    return Promise.reject(error);
  }
);

// Export CancelToken for use in components
api.CancelToken = axios.CancelToken;
api.isCancel = axios.isCancel;

export default api;
