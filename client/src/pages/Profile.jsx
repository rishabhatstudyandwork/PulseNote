import React from "react";

export default function Profile() {
  const user = {
    name: "Rishabhraj Singh",
    email: "rishabh@example.com",
    joined: "August 2025"
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Profile</h2>
      <div className="p-4 border rounded bg-white shadow">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Member Since:</strong> {user.joined}</p>
      </div>
    </div>
  );
}
