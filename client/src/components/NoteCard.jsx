import React from "react";

export default function NoteCard({ note, onDelete, onOpen }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-lg">{note.title || "Untitled"}</h3>
      <p className="text-sm text-gray-600 line-clamp-3">{note.content || ""}</p>
      <div className="text-xs text-gray-400">
        {note.updatedAt ? new Date(note.updatedAt).toLocaleString() : ""}
      </div>
      <div className="mt-2 flex gap-2">
        <button onClick={() => onOpen?.(note)} className="btn">Open</button>
        <button onClick={() => onDelete?.(note)} className="btn-outline">Delete</button>
      </div>
    </div>
  );
}
