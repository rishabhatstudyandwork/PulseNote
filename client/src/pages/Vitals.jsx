import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Vitals() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ systolic: "", diastolic: "", heartRate: "", glucose: "" });

  const load = async () => {
    try {
      const res = await api.get("/api/vitals"); // expect array
      setList(res.data || []);
    } catch {
      setList([]);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await api.post("/api/vitals", form).catch(() => {});
    setForm({ systolic: "", diastolic: "", heartRate: "", glucose: "" });
    load();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Track Vitals</h2>
      <form onSubmit={add} className="bg-white p-4 rounded-xl shadow-sm grid sm:grid-cols-4 gap-3">
        <input className="input" placeholder="Systolic" value={form.systolic} onChange={e=>setForm({...form, systolic:e.target.value})}/>
        <input className="input" placeholder="Diastolic" value={form.diastolic} onChange={e=>setForm({...form, diastolic:e.target.value})}/>
        <input className="input" placeholder="Heart Rate" value={form.heartRate} onChange={e=>setForm({...form, heartRate:e.target.value})}/>
        <input className="input" placeholder="Glucose" value={form.glucose} onChange={e=>setForm({...form, glucose:e.target.value})}/>
        <button className="btn sm:col-span-4" type="submit">Save</button>
      </form>

      <div className="bg-white rounded-xl p-4 shadow-sm">
        {list.length === 0 ? <div className="text-sm text-gray-500">No vitals yet.</div> : (
          <ul className="space-y-2">
            {list.map((v) => (
              <li key={v._id} className="border rounded p-3 text-sm flex gap-6">
                <span>BP: {v.systolic}/{v.diastolic}</span>
                <span>HR: {v.heartRate}</span>
                <span>Glucose: {v.glucose}</span>
                <span className="text-gray-500">{new Date(v.createdAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
