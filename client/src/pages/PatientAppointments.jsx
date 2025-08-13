import { useState } from "react";
import api from "../utils/api";

export default function PatientAppointments({ appointments }) {
  const [uploadingId, setUploadingId] = useState(null);

  const handleFileUpload = async (apptId, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("report", file);

    try {
      setUploadingId(apptId);
      await api.post(`/appointment/upload-report/${apptId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Report uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div>
      {appointments.map((appt) => (
        <div key={appt._id} className="p-4 border rounded-lg mb-3">
          <p><b>Doctor:</b> {appt.doctor.name}</p>
          <p><b>Date:</b> {new Date(appt.date).toLocaleString()}</p>

          <label className="mt-2 inline-block cursor-pointer text-blue-600 underline">
            Upload Report
            <input type="file" hidden onChange={(e) => handleFileUpload(appt._id, e)} />
          </label>

          {uploadingId === appt._id && <p className="text-sm text-gray-500">Uploading...</p>}
        </div>
      ))}
    </div>
  );
}
