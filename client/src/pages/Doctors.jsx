import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Doctors() {
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/api/doctors"); // [{_id,name,specialty}]
        setList(res.data || []);
      } catch {
        setList([]);
      }
    })();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Doctors</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((d) => (
          <div key={d._id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="font-semibold">{d.name}</div>
            <div className="text-sm text-gray-600">{d.specialty}</div>
          </div>
        ))}
        {list.length === 0 && <div className="text-sm text-gray-500">No doctors found.</div>}
      </div>
    </div>
  );
}
