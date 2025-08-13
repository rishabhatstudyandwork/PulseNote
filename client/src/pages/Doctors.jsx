import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/http.js';

export default function Doctors(){
  const [items,setItems] = useState([]);
  const [q,setQ] = useState('');

  useEffect(()=>{ api.doctors().then(setItems); },[]);

  const search = async ()=>{
    const res = await api.doctorSearch({ q });
    setItems(res);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input className="input flex-1" placeholder="Search specialty, area..." value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn" onClick={search}>Search</button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map(d=> (
          <div key={d._id} className="card p-4">
            <div className="font-semibold">{d.user?.name}</div>
            <div className="text-slate/70 text-sm">{d.specialties?.join(', ')}</div>
            <div className="text-slate/70 text-sm">{d.clinicAddress}</div>
            <div className="mt-2 flex justify-between items-center">
              <span className="text-slate">₹{d.fee}</span>
              <Link className="btn-outline" to={`/book/${d._id}`}>Book</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
