import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

export const registerApi = (data) => api.post('/auth/register', data);
export const loginApi = (data) => api.post('/auth/login', data);
export const logoutApi = () => api.post('/auth/logout');
export const profileApi = () => api.get('/auth/profile');

export const getFoodsApi = () => api.get('/foods');
export const getOrdersApi = () => api.get('/orders');
export const getOrderByIdApi = (id) => api.get(`/orders/${id}`);
export const createOrderApi = (data) => api.post('/orders', data);
export const updateOrderStatusApi = (id, orderStatus) =>
  api.put(`/orders/${id}`, { orderStatus });

export default api;
