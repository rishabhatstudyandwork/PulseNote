import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/http.js';
import useSession from '../api/session.js';

export default function Book(){
  const { id } = useParams();
  const { token } = useSession();
  const [doctor,setDoctor] = useState(null);
  const [start,setStart] = useState('');
  const [end,setEnd] = useState('');
  const nav = useNavigate();

  useEffect(()=>{
    (async ()=>{
      const list = await api.doctorSearch({});
      const doc = list.find(x=>x._id===id);
      setDoctor(doc);
      if(doc?.slots?.length){
        const s = doc.slots[0];
        setStart(new Date(s.start).toISOString().slice(0,16));
        setEnd(new Date(s.end).toISOString().slice(0,16));
      }
    })();
  },[id]);

  const submit = async (e)=>{
    e.preventDefault();
    const appt = await api.createAppointment(token, { doctorId:id, slotStart: new Date(start), slotEnd: new Date(end), mode:'tele' });
    nav(`/chat/${appt._id}`);
  };

  if(!doctor) return <p>Loading...</p>;

  return (
    <div className="card p-6 max-w-lg mx-auto space-y-3">
      <h2 className="text-xl font-semibold">Book with {doctor.user?.name}</h2>
      <form className="space-y-3" onSubmit={submit}>
        <label className="block text-sm">Start</label>
        <input className="input" type="datetime-local" value={start} onChange={e=>setStart(e.target.value)} />
        <label className="block text-sm">End</label>
        <input className="input" type="datetime-local" value={end} onChange={e=>setEnd(e.target.value)} />
        <button className="btn w-full">Confirm booking</button>
      </form>
    </div>
  );
}
