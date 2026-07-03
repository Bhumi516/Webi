import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

export const auth = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me'),
};

export const projects = {
  submit: (formData) => api.post('/projects/submit', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const portfolio = {
  getAll: () => api.get('/portfolio'),
  getAllAdmin: () => api.get('/portfolio/all'),
  create: (data) => api.post('/portfolio', data),
  update: (id, data) => api.put(`/portfolio/${id}`, data),
  delete: (id) => api.delete(`/portfolio/${id}`),
};

export const testimonials = {
  getAll: () => api.get('/testimonials'),
  getAllAdmin: () => api.get('/testimonials/all'),
  create: (data) => api.post('/testimonials', data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  delete: (id) => api.delete(`/testimonials/${id}`),
};

export const contact = {
  submit: (data) => api.post('/contact', data),
  getSubmissions: () => api.get('/contact/submissions'),
};

export const dashboard = {
  clientProjects: () => api.get('/dashboard/client/projects'),
  clientProject: (id) => api.get(`/dashboard/client/projects/${id}`),
  clientMessages: (id) => api.get(`/dashboard/client/projects/${id}/messages`),
  clientSendMessage: (id, content) => api.post(`/dashboard/client/projects/${id}/messages`, { content }),
  clientFiles: (id) => api.get(`/dashboard/client/projects/${id}/files`),
  clientUploadFile: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/dashboard/client/projects/${id}/files`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  adminProjects: () => api.get('/dashboard/admin/projects'),
  adminUpdateStatus: (id, status) => api.patch(`/dashboard/admin/projects/${id}/status`, { status }),
  adminAcceptReject: (id, is_accepted) => api.patch(`/dashboard/admin/projects/${id}/accept`, { is_accepted }),
  adminMessages: (id) => api.get(`/dashboard/admin/projects/${id}/messages`),
  adminSendMessage: (id, content) => api.post(`/dashboard/admin/projects/${id}/messages`, { content }),
  adminFiles: (id) => api.get(`/dashboard/admin/projects/${id}/files`),
  adminUploadFile: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/dashboard/admin/projects/${id}/files`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
