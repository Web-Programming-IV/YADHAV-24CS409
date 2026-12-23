import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Auth APIs
export const registerApi = (data) => api.post('/auth/register', data);
export const loginApi = (data) => api.post('/auth/login', data);
export const logoutApi = () => api.post('/auth/logout');
export const profileApi = () => api.get('/auth/profile');

// Food APIs
export const getFoodsApi = (params = {}) => api.get('/foods', { params });
export const createFoodApi = (data) => api.post('/foods', data);
export const updateFoodApi = (id, data) => api.put(`/foods/${id}`, data);
export const deleteFoodApi = (id) => api.delete(`/foods/${id}`);

// Order APIs
export const getOrdersApi = () => api.get('/orders');
export const createOrderApi = (data) => api.post('/orders', data);
export const updateOrderStatusApi = (id, orderStatus) =>
  api.put(`/orders/${id}`, { orderStatus });
export const deleteOrderApi = (id) => api.delete(`/orders/${id}`);

export default api;
