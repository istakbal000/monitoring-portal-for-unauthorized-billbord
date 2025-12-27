import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with base config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Billboard API methods
const billboardApi = {
  // Get all billboards
  getAll: () => api.get('/permitted-billboards'),
  
  // Get single billboard
  getById: (id) => api.get(`/permitted-billboards/${id}`),
  
  // Create new billboard
  create: (data) => api.post('/permitted-billboards', data),
  
  // Update billboard
  update: (id, data) => api.put(`/permitted-billboards/${id}`, data),
  
  // Delete billboard
  delete: (id) => api.delete(`/permitted-billboards/${id}`),
};

// Report API methods
const reportApi = {
  // Create new report
  create: (data) => api.post('/reports', data),
  
  // Get all reports
  getAll: () => api.get('/reports'),
  
  // Get single report
  getById: (id) => api.get(`/reports/${id}`),
  
  // Update report
  update: (id, data) => api.put(`/reports/${id}`, data),
  
  // Delete report
  delete: (id) => api.delete(`/reports/${id}`)
};

// Helper function for making API calls with error handling
export const apiRequest = async (method, url, data = null, config = {}) => {
  try {
    const response = await api({
      method,
      url,
      data,
      ...config
    });
    return response;
  } catch (error) {
    // Re-throw the error to be handled by the component
    throw error;
  }
};

export { api, billboardApi, reportApi };
export default api;
