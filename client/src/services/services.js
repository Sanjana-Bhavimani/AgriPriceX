import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

export const predictionService = {
  predict: (data) => api.post('/predict', data),
  getForecast: (crop) => api.get(`/predict/forecast/${crop}`),
  getHistory: (page = 1, limit = 10) => api.get(`/predict/history?page=${page}&limit=${limit}`),
  getAllHistory: (params) => api.get('/predict/history/all', { params }),
  getStats: () => api.get('/predict/stats'),
};

export const userService = {
  getStats: () => api.get('/users/stats'),
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const contactService = {
  submit: (data) => api.post('/contact', data),
  getAll: (params) => api.get('/contact', { params }),
  updateStatus: (id, status) => api.put(`/contact/${id}`, { status }),
  delete: (id) => api.delete(`/contact/${id}`),
};

export const notificationService = {
  getForUser: () => api.get('/notifications'),
  getAll: () => api.get('/notifications/all'),
  create: (data) => api.post('/notifications', data),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/mark-all-read'),
  delete: (id) => api.delete(`/notifications/${id}`),
};
