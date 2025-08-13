import React, { useState } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([
    { id: 1, title: "First Note", content: "This is your first note!" },
    { id: 2, title: "Second Note", content: "PulseNote helps you organize thoughts." },
  ]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Notes</h2>
      {notes.length > 0 ? (
        <ul className="space-y-4">
          {notes.map((note) => (
            <li key={note.id} className="p-4 border rounded bg-white shadow">
              <h3 className="font-semibold">{note.title}</h3>
              <p className="text-gray-600">{note.content}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No notes found. Start adding some!</p>
      )}
    </div>
  );
}
