import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

export const registerApi = (payload) => api.post('/auth/register', payload);
export const loginApi = (payload) => api.post('/auth/login', payload);
export const fetchFoodsApi = () => api.get('/foods');
export const placeOrderApi = (payload) => api.post('/orders', payload);

export default api;
