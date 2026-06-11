import api from './api'

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
}

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats'),
}

export const threatService = {
  getAll: () => api.get('/threats'),
  getActive: () => api.get('/threats/active'),
  getLogs: () => api.get('/threats/logs'),
  simulate: () => api.post('/threats/simulate'),
  analyze: (data) => api.post('/threats/analyze', data),
}

export const agentService = {
  monitor: (data) => api.post('/agent/monitor', data),
  investigate: (data) => api.post('/agent/investigate', data),
  assessRisk: (data) => api.post('/agent/risk', data),
  respond: (data) => api.post('/agent/respond', data),
  report: (data) => api.post('/agent/report', data),
}

export const reportService = {
  getAll: () => api.get('/reports'),
  getById: (id) => api.get(`/reports/${id}`),
}

export const userService = {
  getAll: () => api.get('/users'),
  delete: (id) => api.delete(`/users/${id}`),
}
