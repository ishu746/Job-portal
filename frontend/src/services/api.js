import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    
    console.log('📤 API Request Details:');
    console.log('  URL:', config.method?.toUpperCase(), config.url);
    console.log('  Full URL:', config.baseURL + config.url);
    console.log('  Token present:', token ? 'Yes' : 'No');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('  Authorization header:', `Bearer ${token.substring(0, 20)}...`);
    } else {
      console.log('❌ No token found in localStorage');
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    console.log('📥 API Success:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('📥 API Error Details:');
    console.error('  Status:', error.response?.status);
    console.error('  URL:', error.config?.url);
    console.error('  Error:', error.response?.data);
    
    if (error.response?.status === 401) {
      console.error('❌ 401 Unauthorized - Token might be expired or invalid');
      console.error('❌ Clearing localStorage and dispatching logout event');
      
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Dispatch custom event for AuthContext to handle
      window.dispatchEvent(new Event('auth-logout'));
      
      // Only redirect if not already on login/register page
      if (!window.location.pathname.includes('/login') && 
          !window.location.pathname.includes('/register')) {
        setTimeout(() => {
          window.location.href = '/login';
        }, 100);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
