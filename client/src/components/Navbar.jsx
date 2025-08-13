import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <Link to="/" className="text-lg font-bold">PulseNote</Link>
      <div className="flex space-x-4">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/notes" className="hover:text-gray-200">Notes</Link>
        <Link to="/profile" className="hover:text-gray-200">Profile</Link>
      </div>
    </nav>
  );
}
