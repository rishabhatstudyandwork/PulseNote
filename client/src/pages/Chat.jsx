import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Chat() {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/api/chat/threads"); // expect safe 200 []
        setThreads(res.data || []);
      } catch {
        setThreads([]);
      }
    })();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Secure Chat</h2>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        {threads.length === 0 ? (
          <div className="text-sm text-gray-500">No conversations yet.</div>
        ) : (
          <ul className="space-y-2">
            {threads.map((t) => (
              <li key={t._id} className="border rounded p-3">
                <div className="font-medium">{t.doctor?.name || "Doctor"}</div>
                <div className="text-sm text-gray-600">{t.lastMessage || "…"}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
