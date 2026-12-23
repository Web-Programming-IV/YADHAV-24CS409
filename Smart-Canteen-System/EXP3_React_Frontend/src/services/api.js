import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const fetchFoods = (params = {}) => api.get('/foods', { params });
export const createOrder = (orderData) => api.post('/orders', orderData);
export const fetchOrders = (params = {}) => api.get('/orders', { params });

export default api;
