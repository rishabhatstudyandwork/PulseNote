import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Admin Dashboard
      </h1>
      <p className="text-gray-600 mb-6">
        Manage users, monitor appointments, and oversee system reports.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Manage Users */}
        <Link
          to="/manage-users"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Manage Users</h2>
          <p className="text-gray-500">Add, edit, or remove patients and doctors.</p>
        </Link>

        {/* Appointment Overview */}
        <Link
          to="/appointments-overview"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Appointments Overview</h2>
          <p className="text-gray-500">Track clinic activity and bookings.</p>
        </Link>

        {/* System Reports */}
        <Link
          to="/system-reports"
          className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-2">System Reports</h2>
          <p className="text-gray-500">View system logs and activity reports.</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
