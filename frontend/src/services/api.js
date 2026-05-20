import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // La ruta del backend
});

// Interceptor añadir el token a cada petición auto
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;