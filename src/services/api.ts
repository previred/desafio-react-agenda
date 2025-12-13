/// <reference types="vite/client" />
import axios from 'axios';

/**
 * Axios instance used across the app.
 * A single instance centralizes configuration and interceptors if needed.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:9000/api',
  timeout: 5000,
});

api.interceptors.response.use(
  (resp) => resp,
  (error) => {
    // Normalize errors: return message for UI consumption
    const message = error?.response?.data?.message || error.message || 'Error de red';
    return Promise.reject(new Error(message));
  }
);

export default api;
