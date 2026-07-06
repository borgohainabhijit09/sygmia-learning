import axios from 'axios';
import { useAuthStore } from '../store/authStore';

export const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Match the backend API port
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor to handle 401s (token expiry)
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401) {
    // Automatically log out if token is invalid or expired
    useAuthStore.getState().logout();
  }
  return Promise.reject(error);
});
