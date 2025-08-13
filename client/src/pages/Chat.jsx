import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import { api } from '../api/http.js';
import useSession from '../api/session.js';

export default function Chat(){
  const { appointmentId } = useParams();
  const { user } = useSession();
  const [messages,setMessages] = useState([]);
  const [text,setText] = useState('');
  const socketRef = useRef(null);

  useEffect(()=>{
    api.messages(null, appointmentId).then(setMessages);
    const s = io(import.meta.env.VITE_API_URL, { transports:['websocket'] });
    socketRef.current = s;
    s.emit('join', appointmentId);
    s.on('message:new', msg => setMessages(m=>[...m, msg]));
    return ()=> s.disconnect();
  },[appointmentId]);

  const send = ()=>{
    if(!text.trim()) return;
    socketRef.current.emit('message:new', { appointmentId, senderId: user.id, body: text });
    setText('');
  };

  return (
    <div className="card p-4 max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold mb-2">Secure chat</h2>
      <div className="h-80 overflow-y-auto bg-white/60 rounded p-3 space-y-2">
        {messages.map(m=> (
          <div key={m._id} className={"px-3 py-2 rounded " + (m.sender===user.id ? "bg-teal/20 ml-auto max-w-[70%]" : "bg-sage/30 max-w-[70%]")}>
            <div className="text-sm">{m.body}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="input flex-1" placeholder="Type a message..." value={text} onChange={e=>setText(e.target.value)} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
