// client/src/pages/VisitSummary.jsx
import React from "react";

const VisitSummary = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Visit Summary</h1>
      <p className="text-gray-700">
        Here you can view and export your visit summary as a PDF.
      </p>

      <div className="mt-6 border p-4 rounded shadow-sm bg-white">
        <h2 className="font-semibold mb-2">Visit Details</h2>
        <p><strong>Date:</strong> 2025-08-14</p>
        <p><strong>Doctor:</strong> Dr. Sarah Johnson</p>
        <p><strong>Reason:</strong> Regular Checkup</p>
        <p><strong>Notes:</strong> Patient in good health.</p>
      </div>

      <button
        onClick={() => alert("PDF export feature coming soon!")}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Export PDF
      </button>
    </div>
  );
};

export default VisitSummary;
