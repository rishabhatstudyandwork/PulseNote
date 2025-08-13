import React from "react";
import { Link } from "react-router-dom";

const DoctorDashboard = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Doctor Dashboard
      </h1>
      <p className="text-gray-600 mb-6">
        Manage your appointments, view patient reports, and update visit summaries.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* View Appointments */}
        <Link
          to="/appointments"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">View Appointments</h2>
          <p className="text-gray-500">Check upcoming patient visits.</p>
        </Link>

        {/* Patient Reports */}
        <Link
          to="/patient-reports"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Patient Reports</h2>
          <p className="text-gray-500">Access uploaded prescriptions and lab results.</p>
        </Link>

        {/* Visit Summaries */}
        <Link
          to="/visit-summary"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Visit Summaries</h2>
          <p className="text-gray-500">Generate and export patient visit notes as PDF.</p>
        </Link>
      </div>
    </div>
  );
};

export default DoctorDashboard;
