import React, { useState } from 'react';
import { api } from '../api/http.js';
import useSession from '../api/session.js';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName] = useState('Rishabh');
  const [email,setEmail] = useState('rishabh@example.com');
  const [password,setPassword] = useState('secret123');
  const [role,setRole] = useState('patient');
  const [error,setError] = useState(''); const [loading,setLoading]=useState(false);
  const { login } = useSession(); const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault(); setLoading(true); setError('');
    try{
      const data = await api.register(name,email,password,role);
      login(data); nav('/dashboard');
    }catch(err){ setError(err.message); } finally{ setLoading(false); }
  };

  return (
    <div className="card p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-3">Create your account</h2>
      <form className="space-y-3" onSubmit={submit}>
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        {error && <p className="text-red-600">{error}</p>}
        <button className="btn w-full" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
      </form>
    </div>
  );
}
