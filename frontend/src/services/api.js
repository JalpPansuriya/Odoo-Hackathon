import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

// hydrate auth token from localStorage on load
const storedToken = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
if (storedToken) {
  api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
}

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem('authToken');
    delete api.defaults.headers.common.Authorization;
  }
};

// Redirect to login on 401/403 and clear token
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      // Only redirect on unauthorized; for 403, let UI show a message
      setAuthToken(null);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const Api = {
  login: (payload) => api.post('/auth/login', payload).then((r) => {
    const { token } = r.data;
    setAuthToken(token);
    return r.data;
  }),
  listEquipment: () => api.get('/equipments').then(r => r.data),
  getEquipmentRequests: (id) => api.get(`/equipments/${id}/maintenance-requests`).then(r => r.data),
  listTeams: () => api.get('/maintenance-teams').then(r => r.data),
  listRequests: (params = '') => api.get(`/maintenance-requests${params}`).then(r => r.data),
  createRequest: (payload) => api.post('/maintenance-requests', payload).then(r => r.data),
  updateStage: (id, payload) => api.patch(`/maintenance-requests/${id}/stage`, payload).then(r => r.data),
  allocateIfFree: (id) => api.post(`/maintenance-requests/${id}/allocate`).then(r => r.data),
  getKanban: () => api.get('/maintenance-requests/kanban').then(r => r.data),
  getCalendar: () => api.get('/maintenance-requests/calendar').then(r => r.data),
};

export default api;
