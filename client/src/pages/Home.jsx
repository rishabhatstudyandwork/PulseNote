// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-white text-center py-16">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to PulseNote
      </h1>
      <p className="text-gray-600 mb-8">
        Your all-in-one Tele-Health & Personal Health Diary.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <Link
          to="/book"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          Book Appointment
        </Link>
        <Link
          to="/chat"
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          Secure Chat
        </Link>
        <Link
          to="/upload"
          className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700"
        >
          Upload Reports
        </Link>
        <Link
          to="/vitals"
          className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow hover:bg-orange-700"
        >
          Track Vitals
        </Link>
      </div>
    </div>
  );
}
