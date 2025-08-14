import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Reports() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    try {
      const res = await api.get("/api/reports"); // expect list
      setFiles(res.data || []);
    } catch {
      setFiles([]);
    }
  };

  useEffect(() => { load(); }, []);

  const onUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const form = new FormData();
    form.append("file", f);
    setUploading(true);
    try {
      await api.post("/api/reports/upload", form, { headers: { "Content-Type": "multipart/form-data" } });
      await load();
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Prescriptions & Reports</h2>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <input type="file" onChange={onUpload} disabled={uploading} />
      </div>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        {files.length === 0 ? <div className="text-sm text-gray-500">No files uploaded.</div> : (
          <ul className="space-y-2">
            {files.map((f) => (
              <li key={f._id} className="border rounded p-3 text-sm flex justify-between">
                <span>{f.filename}</span>
                <a className="underline" href={`${import.meta.env.VITE_API_URL}/api/reports/${f._id}`} target="_blank" rel="noreferrer">View</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
