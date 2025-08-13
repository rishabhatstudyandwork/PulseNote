import React, { useEffect, useState } from 'react';
import useSession from '../../api/session';
import { diaryApi } from '../../api/diary';

export default function DiaryList(){
  const { token } = useSession();
  const [items,setItems] = useState([]);
  const [form,setForm] = useState({ date: new Date().toISOString().slice(0,10), symptoms:'', medications:'', vitals:{ bpSys:'', bpDia:'', heartRate:'', glucose:'', weight:'' } });
  const [loading,setLoading] = useState(false);

  const load = async ()=> {
    try {
      const data = await diaryApi.list(token);
      setItems(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(()=>{ if(token) load(); },[token]);

  const submit = async (e)=> {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        date: form.date,
        symptoms: form.symptoms,
        medications: form.medications ? form.medications.split(',').map(s=>s.trim()).filter(Boolean) : [],
        vitals: Object.fromEntries(Object.entries(form.vitals).map(([k,v])=>[k, v===''? undefined : Number(v)]))
      };
      await diaryApi.create(token, payload);
      setForm({ date: new Date().toISOString().slice(0,10), symptoms:'', medications:'', vitals:{ bpSys:'', bpDia:'', heartRate:'', glucose:'', weight:'' } });
      await load();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-4">
        <h2 className="text-lg font-semibold mb-2">Add diary entry</h2>
        <form className="space-y-3" onSubmit={submit}>
          <input className="input" type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} />
          <input className="input" placeholder="Symptoms (optional)" value={form.symptoms} onChange={e=>setForm({...form, symptoms:e.target.value})} />
          <input className="input" placeholder="Medications (comma separated)" value={form.medications} onChange={e=>setForm({...form, medications:e.target.value})} />
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="BP Sys" value={form.vitals.bpSys} onChange={e=>setForm({ ...form, vitals:{ ...form.vitals, bpSys:e.target.value }})} />
            <input className="input" placeholder="BP Dia" value={form.vitals.bpDia} onChange={e=>setForm({ ...form, vitals:{ ...form.vitals, bpDia:e.target.value }})} />
            <input className="input" placeholder="Heart Rate" value={form.vitals.heartRate} onChange={e=>setForm({ ...form, vitals:{ ...form.vitals, heartRate:e.target.value }})} />
            <input className="input" placeholder="Glucose" value={form.vitals.glucose} onChange={e=>setForm({ ...form, vitals:{ ...form.vitals, glucose:e.target.value }})} />
            <input className="input col-span-2" placeholder="Weight (kg)" value={form.vitals.weight} onChange={e=>setForm({ ...form, vitals:{ ...form.vitals, weight:e.target.value }})} />
          </div>
          <button className="btn w-full" disabled={loading}>{loading? 'Saving...' : 'Save entry'}</button>
        </form>
      </div>

      <div className="space-y-3">
        {items.map(e=> (
          <div className="card p-4" key={e._id}>
            <div className="font-medium">{new Date(e.date).toLocaleDateString()}</div>
            <div className="text-sm text-slate/70">{e.symptoms || '—'}</div>
            <div className="text-sm text-slate/70">{(e.medications||[]).join(', ')}</div>
            <div className="text-sm">BP: {e.vitals?.bpSys || '—'}/{e.vitals?.bpDia || '—'} | HR: {e.vitals?.heartRate || '—'} | Glucose: {e.vitals?.glucose || '—'} | Wt: {e.vitals?.weight || '—'}kg</div>
          </div>
        ))}
        {!items.length && <p className="text-slate/60">No entries yet.</p>}
      </div>
    </div>
  );
}
