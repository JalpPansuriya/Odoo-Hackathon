const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080/api';

export async function fetchJson(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || 'Request failed');
  }
  return res.json();
}

export const Api = {
  login: (payload) => fetchJson('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  listRequests: (params = '') => fetchJson(`/maintenance-requests${params}`),
  getKanban: () => fetchJson('/maintenance-requests/kanban'),
  getCalendar: () => fetchJson('/maintenance-requests/calendar'),
  updateStage: (id, payload) => fetchJson(`/maintenance-requests/${id}/stage`, { method: 'PATCH', body: JSON.stringify(payload) }),
  assignTechnician: (id, payload) => fetchJson(`/maintenance-requests/${id}/assign`, { method: 'PATCH', body: JSON.stringify(payload) }),
  createRequest: (payload) => fetchJson('/maintenance-requests', { method: 'POST', body: JSON.stringify(payload) }),
  listEquipments: () => fetchJson('/equipments'),
  listEquipmentRequests: (equipmentId) => fetchJson(`/maintenance-requests?equipmentId=${equipmentId}`),
  listTeams: () => fetchJson('/maintenance-teams'),
};
