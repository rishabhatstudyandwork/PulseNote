import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Profile() {
  const [me, setMe] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/api/me"); // {name,email,role,...}
        setMe(res.data || null);
      } catch {
        setMe(null);
      }
    })();
  }, []);

  if (!me) return <div className="text-sm text-gray-500">Not signed in.</div>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>
      <div className="space-y-2 text-sm">
        <div><span className="text-gray-500">Name:</span> {me.name}</div>
        <div><span className="text-gray-500">Email:</span> {me.email}</div>
        <div><span className="text-gray-500">Role:</span> {me.role}</div>
      </div>
    </div>
  );
}
