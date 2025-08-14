import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, doctors: 0, appointments: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [u, d, a] = await Promise.all([
          api.get("/api/admin/users/count").catch(() => ({ data: { count: 0 } })),
          api.get("/api/doctors/count").catch(() => ({ data: { count: 0 } })),
          api.get("/api/appointments/count").catch(() => ({ data: { count: 0 } })),
        ]);
        setStats({ users: u.data.count || 0, doctors: d.data.count || 0, appointments: a.data.count || 0 });
      } catch {
        setStats({ users: 0, doctors: 0, appointments: 0 });
      }
    })();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Admin Dashboard</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-sm text-gray-500 capitalize">{k}</div>
            <div className="text-3xl font-bold mt-1">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
