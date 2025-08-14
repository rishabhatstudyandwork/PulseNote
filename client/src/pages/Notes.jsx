import React, { useEffect, useState } from "react";
import api from "../utils/api";
import NoteCard from "../components/NoteCard";
import { socket } from "../utils/socket";

const NOTES_PATH = "/api/notes"; // change to "/api/diary" if needed

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get(NOTES_PATH);
      setNotes(Array.isArray(data) ? data : data?.items || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (e) => {
    e.preventDefault();
    if (!form.title.trim() && !form.content.trim()) return;
    try {
      await api.post(NOTES_PATH, form);
      setForm({ title: "", content: "" });
      load();
      socket.emit("note:changed");
    } catch (e) {
      console.error("Create failed:", e?.response?.data || e.message);
    }
  };

  const deleteNote = async (note) => {
    try {
      await api.delete(`${NOTES_PATH}/${note._id}`);
      setNotes(prev => prev.filter(n => n._id !== note._id));
      socket.emit("note:changed");
    } catch (e) {
      console.error("Delete failed:", e?.response?.data || e.message);
    }
  };

  useEffect(() => {
    load();
    socket.on("note:changed", load);
    return () => socket.off("note:changed", load);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={createNote} className="bg-white rounded-lg shadow p-4 grid gap-3">
        <h2 className="text-lg font-semibold">Create a note</h2>
        <input
          className="input"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
        />
        <textarea
          className="input min-h-[120px]"
          placeholder="Write something…"
          value={form.content}
          onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
        />
        <div className="flex justify-end">
          <button type="submit" className="btn">Save</button>
        </div>
      </form>

      {loading ? (
        <div className="text-center text-gray-500">Loading notes…</div>
      ) : notes.length === 0 ? (
        <div className="text-gray-500">No notes yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <NoteCard key={n._id} note={n} onDelete={deleteNote} onOpen={() => {}} />
          ))}
        </div>
      )}
    </div>
  );
}
