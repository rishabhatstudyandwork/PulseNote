// src/pages/TrackVitals.jsx
import React, { useState } from "react";

export default function TrackVitals() {
  const [vitals, setVitals] = useState({
    bloodPressure: "",
    heartRate: "",
    sugarLevel: "",
    temperature: "",
  });

  const handleChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Vitals saved:", vitals);
    alert("Vitals recorded successfully!");
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Track Your Vitals</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="bloodPressure"
          placeholder="Blood Pressure (e.g., 120/80)"
          value={vitals.bloodPressure}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="heartRate"
          placeholder="Heart Rate (BPM)"
          value={vitals.heartRate}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="sugarLevel"
          placeholder="Sugar Level (mg/dL)"
          value={vitals.sugarLevel}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="temperature"
          placeholder="Body Temperature (°C)"
          value={vitals.temperature}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Vitals
        </button>
      </form>
    </div>
  );
}
