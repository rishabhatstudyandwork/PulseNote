import React, { useEffect, useState } from "react";
import api from "../utils/api"; // your axios singleton
import { useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: localStorage.getItem("name") || "",
    patientEmail: localStorage.getItem("email") || "",
    doctorId: "",
    date: "",
    reason: "",
  });
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get("/api/doctors"); // expects [{_id,name,specialty}]
        if (!cancelled) setDoctors(res.data || []);
      } catch (err) {
        console.error("Failed to load doctors:", err);
      } finally {
        if (!cancelled) setLoadingDoctors(false);
      }
    })();
    return () => (cancelled = true);
  }, []);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    if (!form.doctorId || !form.date) {
      setMessage({ type: "error", text: "Please choose a doctor and date/time." });
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        patientName: form.patientName,
        patientEmail: form.patientEmail,
        doctorId: form.doctorId,
        date: new Date(form.date).toISOString(),
        reason: form.reason,
      };
      const res = await api.post("/api/appointments", payload);
      setMessage({ type: "success", text: "Appointment requested ✅" });
      // navigate to appointments list or appointment detail
      setTimeout(() => navigate("/appointments"), 700);
    } catch (err) {
      console.error("Create appointment failed", err);
      setMessage({ type: "error", text: err?.response?.data?.message || "Failed to create appointment" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Book an appointment</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <label className="block">
          <div className="text-sm text-gray-500">Your name</div>
          <input name="patientName" value={form.patientName} onChange={handleChange} className="input" />
        </label>

        <label className="block">
          <div className="text-sm text-gray-500">Email</div>
          <input name="patientEmail" value={form.patientEmail} onChange={handleChange} className="input" type="email" />
        </label>

        <label className="block">
          <div className="text-sm text-gray-500">Doctor</div>
          {loadingDoctors ? (
            <div className="text-sm text-gray-500">Loading doctors…</div>
          ) : (
            <select name="doctorId" value={form.doctorId} onChange={handleChange} className="input">
              <option value="">— Select a doctor —</option>
              {doctors.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name} {d.specialty ? `— ${d.specialty}` : ""}
                </option>
              ))}
            </select>
          )}
        </label>

        <label className="block">
          <div className="text-sm text-gray-500">Date & time</div>
          <input name="date" value={form.date} onChange={handleChange} type="datetime-local" className="input" />
        </label>

        <label className="block">
          <div className="text-sm text-gray-500">Reason for visit (optional)</div>
          <textarea name="reason" value={form.reason} onChange={handleChange} className="input min-h-[100px]" />
        </label>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Booking…" : "Book Appointment"}
          </button>
          <button type="button" className="btn-outline" onClick={() => navigate(-1)}>Cancel</button>
        </div>

        {message && (
          <div className={`text-sm mt-2 ${message.type === "error" ? "text-red-600" : "text-green-600"}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
}
