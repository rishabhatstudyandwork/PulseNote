import { http } from './http';

export const getDiaryEntries = {
  list: (token) => http('/api/diary', { token }),
  create: (token, entry) => http('/api/diary', { method: 'POST', body: entry, token }),
  update: (token, id, patch) => http(`/api/diary/${id}`, { method: 'PATCH', body: patch, token }),
  remove: (token, id) => http(`/api/diary/${id}`, { method: 'DELETE', token })
};
