import React from "react";
import { Link } from "react-router-dom";

const PatientDashboard = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Patient Dashboard
      </h1>
      <p className="text-gray-600 mb-6">
        Welcome to your personal health dashboard. Here you can manage appointments, track vitals, and upload reports.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Book Appointment */}
        <Link
          to="/appointments"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Book Appointment</h2>
          <p className="text-gray-500">Schedule a visit with a doctor of your choice.</p>
        </Link>

        {/* Track Vitals */}
        <Link
          to="/vitals"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Track Vitals</h2>
          <p className="text-gray-500">Record and monitor your blood pressure, sugar, etc.</p>
        </Link>

        {/* Upload Reports */}
        <Link
          to="/reports"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Upload Reports</h2>
          <p className="text-gray-500">Store your prescriptions and lab reports securely.</p>
        </Link>
      </div>
    </div>
  );
};

export default PatientDashboard;
