/**
 * HTTP service wrapper using axios
 * Exposes a configured axios instance that points to the backend API
 * and applies common headers and interceptors
 *
 * Example usage:
 * import http from '../services/http';
 * const resp = await http.get('/users');
 */
import axios from 'axios';

const base = (import.meta as any).env.VITE_API_BASE_URL || '/api';

const http = axios.create({
  baseURL: base,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor to extract pagination headers if needed
http.interceptors.response.use(
  (resp) => resp,
  (error) => {
    // Re-throw error to be handled by callers; we can centralize logging here
    return Promise.reject(error);
  }
);

export default http;
