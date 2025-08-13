const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export function http(path, { method='GET', body, token } = {}) {
  return fetch(`${API}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  }).then(async r => {
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.message || 'Request failed');
    return data;
  });
}

export const api = {
  login: (email,password)=> http('/api/auth/login',{ method:'POST', body:{ email,password } }),
  register: (name,email,password,role)=> http('/api/auth/register',{ method:'POST', body:{ name,email,password,role } }),
  doctors: ()=> http('/api/doctors'),
  doctorSearch: (params)=> http('/api/doctors?'+ new URLSearchParams(params).toString() ),
  createAppointment: (token, payload)=> http('/api/appointments',{ method:'POST', body: payload, token }),
  myAppointments: (token)=> http('/api/appointments/mine',{ token }),
  messages: (token, id)=> http(`/api/appointments/${id}/messages`, { token }),
  // ---------- new
  generateSummary: (token, id, payload) => http(`/api/appointments/${id}/summary`, { method: 'POST', body: payload, token })
};
