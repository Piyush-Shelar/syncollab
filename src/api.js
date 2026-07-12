/**
 * api.js – Centralized fetch utility for DevEx Hub
 *
 * Automatically attaches the JWT Authorization header from localStorage.
 * All API calls go to http://localhost:5000/api/...
 */

const BASE_URL = 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('devex_token');
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'API request failed');
  }

  return res.json();
}

// ── Auth ────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (username, password) =>
    apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  register: (username, password, confirmPassword, name, role) =>
    apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password, confirmPassword, name, role }),
    }),

  me: () => apiFetch('/auth/me'),
};

// ── Nodes ───────────────────────────────────────────────────────────────────
export const nodesAPI = {
  getAll:  ()            => apiFetch('/nodes'),
  create:  (data)        => apiFetch('/nodes', { method: 'POST', body: JSON.stringify(data) }),
  update:  (id, data)    => apiFetch(`/nodes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove:  (id)          => apiFetch(`/nodes/${id}`, { method: 'DELETE' }),
};

// ── Connections ─────────────────────────────────────────────────────────────
export const connectionsAPI = {
  getAll:  ()          => apiFetch('/connections'),
  create:  (from, to)  => apiFetch('/connections', { method: 'POST', body: JSON.stringify({ from, to }) }),
  remove:  (from, to)  => apiFetch('/connections', { method: 'DELETE', body: JSON.stringify({ from, to }) }),
};

// ── Tasks ───────────────────────────────────────────────────────────────────
export const tasksAPI = {
  getAll:  ()         => apiFetch('/tasks'),
  create:  (data)     => apiFetch('/tasks', { method: 'POST', body: JSON.stringify(data) }),
  update:  (id, data) => apiFetch(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove:  (id)       => apiFetch(`/tasks/${id}`, { method: 'DELETE' }),
};

// ── Messages ─────────────────────────────────────────────────────────────────
export const messagesAPI = {
  getAll: ()        => apiFetch('/messages'),
  send:   (content) => apiFetch('/messages', { method: 'POST', body: JSON.stringify({ content }) }),
};

// ── Files ────────────────────────────────────────────────────────────────────
export const filesAPI = {
  getAll: () => apiFetch('/files'),

  upload: (file) => {
    const token   = getToken();
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${BASE_URL}/files`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    }).then(async (res) => {
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || 'Upload failed');
      }
      return res.json();
    });
  },

  // Returns a download URL that the browser can navigate to
  downloadUrl: (id) => `${BASE_URL}/files/${id}/download`,

  remove: (id) => apiFetch(`/files/${id}`, { method: 'DELETE' }),
};

// ── Activities ───────────────────────────────────────────────────────────────
export const activitiesAPI = {
  getAll:  ()                         => apiFetch('/activities'),
  log:     (user, action, tag)        => apiFetch('/activities', { method: 'POST', body: JSON.stringify({ user, action, tag }) }),
  clear:   ()                         => apiFetch('/activities', { method: 'DELETE' }),
};

// ── Deadlines ─────────────────────────────────────────────────────────────────
export const deadlinesAPI = {
  getAll:  ()       => apiFetch('/deadlines'),
  update:  (data)   => apiFetch('/deadlines', { method: 'PUT', body: JSON.stringify(data) }),
};

// ── Environment Drift ─────────────────────────────────────────────────────────
export const envDriftAPI = {
  getConfig:      ()        => apiFetch('/env/config'),
  publishConfig:  (content) => apiFetch('/env/config', { method: 'PUT', body: JSON.stringify({ content }) }),
  getChecks:      ()        => apiFetch('/env/checks'),
  submitCheck:    (data)    => apiFetch('/env/checks', { method: 'POST', body: JSON.stringify(data) }),
  deleteCheck:    (id)      => apiFetch(`/env/checks/${id}`, { method: 'DELETE' }),
  clearAllChecks: ()        => apiFetch('/env/checks', { method: 'DELETE' }),
};
