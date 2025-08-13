import React, { useState } from "react";

function PatientVitals() {
  const [vitals, setVitals] = useState({
    bloodPressure: "",
    heartRate: "",
    temperature: "",
    weight: ""
  });

  const handleChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Vitals submitted:", vitals);
    alert("Vitals updated successfully!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Patient Vitals</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="bloodPressure"
          placeholder="Blood Pressure"
          value={vitals.bloodPressure}
          onChange={handleChange}
        />
        <input
          type="text"
          name="heartRate"
          placeholder="Heart Rate"
          value={vitals.heartRate}
          onChange={handleChange}
        />
        <input
          type="text"
          name="temperature"
          placeholder="Temperature"
          value={vitals.temperature}
          onChange={handleChange}
        />
        <input
          type="text"
          name="weight"
          placeholder="Weight"
          value={vitals.weight}
          onChange={handleChange}
        />
        <button type="submit">Save Vitals</button>
      </form>
    </div>
  );
}

export default PatientVitals;
