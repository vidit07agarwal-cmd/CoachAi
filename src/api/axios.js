import axios from 'axios';

/**
 * Centralized Axios instance.
 *
 * NOTE: This project is currently FRONTEND-ONLY. No backend is connected yet.
 * This instance is pre-configured so that when a backend becomes available,
 * you only need to:
 *   1. Set VITE_API_BASE_URL in a .env file
 *   2. Swap the mock functions in /services/*.js with real calls using `api`
 *
 * No other part of the frontend needs to change.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor slot (e.g. attach auth token later)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('coachai_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor slot (e.g. global error handling later)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error normalization point for future backend integration.
    return Promise.reject(error);
  }
);

export default api;
