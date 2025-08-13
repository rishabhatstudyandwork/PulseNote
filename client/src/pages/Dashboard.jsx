import React, { useEffect, useState } from 'react';
import useSession from '../api/session.js';
import { api } from '../api/http.js';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, token } = useSession();
  const [appts, setAppts] = useState([]);

  useEffect(() => {
    api.myAppointments(token).then(setAppts);
  }, [token]);

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-semibold">Hi {user.name.split(' ')[0]} 👋</h2>
      <p className="text-slate/70">Your upcoming appointments</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {appts.map(a => (
          <div className="card p-4" key={a._id}>
            <div className="font-medium">{a.doctor?.user?.name || 'Doctor'}</div>
            <div className="text-sm text-slate/70">{new Date(a.slotStart).toLocaleString()}</div>
            
            {/* Chat button remains for all users */}
            <Link className="btn-outline mt-2 inline-block" to={`/chat/${a._id}`}>
              Open chat
            </Link>
            
            {/* New conditional summary section */}
            {user.role === "doctor" ? (
              <button
                className="btn-outline mt-2 w-full"
                onClick={async () => {
                  try {
                    // Example hardcoded values - replace with dynamic input in real implementation
                    await api.generateSummary(token, a._id, { 
                      notes: "Routine check; advise hydration.", 
                      meds: ["Paracetamol 500mg"] 
                    });
                    
                    // Refresh appointments to show updated summary
                    const updated = await api.myAppointments(token);
                    setAppts(updated);
                  } catch (err) {
                    console.error(err);
                    alert(err.message || 'Could not generate summary');
                  }
                }}
              >
                Generate summary PDF
              </button>
            ) : (
              a.summaryPdfUrl ? (
                <a 
                  className="btn-outline mt-2 w-full inline-block text-center"
                  href={`${import.meta.env.VITE_API_URL}${a.summaryPdfUrl}`} 
                  target="_blank"
                  rel="noreferrer"
                >
                  Download summary
                </a>
              ) : (
                <span className="text-slate/60 text-sm mt-2 inline-block w-full text-center">
                  No summary yet
                </span>
              )
            )}
          </div>
        ))}
      </div>
      {!appts.length && (
        <p className="text-slate/60">
          No appointments yet. <Link className="underline" to="/doctors">Find a doctor</Link>
        </p>
      )}
    </div>
  );
}