import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Send HTTP-only JWT cookie automatically
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const registerApi = (data) => api.post('/auth/register', data);
export const loginApi = (data) => api.post('/auth/login', data);
export const logoutApi = () => api.post('/auth/logout');
export const profileApi = () => api.get('/auth/profile');
export const adminOverviewApi = () => api.get('/auth/admin');

export default api;
