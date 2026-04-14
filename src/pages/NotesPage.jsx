import { useState, useEffect } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  arrayUnion
} from "firebase/firestore";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import useNotes from "../hooks/useNotes";
import SmartText from "../components/SmartText";

const NotesPage = () => {
  const { notes, fetchNotes } = useNotes();

  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("Default");
  const [darkMode, setDarkMode] = useState(false);
  const [noteColor, setNoteColor] = useState("#86efac");

  const navigate = useNavigate();
  const notesRef = collection(db, "notes");

  useEffect(() => {
    fetchNotes();
  }, []);

  // ADD NOTE
  const addNote = async () => {
    if (!note) return toast.error("Enter note");

    await addDoc(notesRef, {
      text: note,
      userId: auth.currentUser.uid,
      pinned: false,
      tag,
      color: noteColor,
      createdAt: new Date(),
      sharedWith: []
    });

    toast.success("Note added ✔");
    setNote("");
    fetchNotes();
  };

  // DELETE
  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
    toast.success("Note deleted 🗑️");
    fetchNotes();
  };

  // PIN
  const togglePin = async (id, status) => {
    await updateDoc(doc(db, "notes", id), {
      pinned: !status
    });

    toast.success("Pin updated 📌");
    fetchNotes();
  };

  // EDIT
  const editNote = async (id, oldText) => {
    const newText = prompt("Edit your note:", oldText);
    if (!newText) return;

    await updateDoc(doc(db, "notes", id), {
      text: newText
    });

    toast.success("Note updated ✏️");
    fetchNotes();
  };

  // SHARE
  const shareNote = async (id) => {
    const email = prompt("Enter email to share:");
    if (!email) return;

    await updateDoc(doc(db, "notes", id), {
      sharedWith: arrayUnion(email)
    });

    toast.success(`Shared with ${email} 🔗`);
    fetchNotes();
  };

  // LOGOUT
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  // 🔍 FILTER
  const filteredNotes = notes.filter((n) =>
    n.text.toLowerCase().includes(search.toLowerCase())
  );

  const sortedNotes = [...filteredNotes].sort((a, b) => b.pinned - a.pinned);

  return (
    <div className={darkMode ? "bg-black min-h-screen p-5" : "bg-gray-100 min-h-screen p-5"}>

      {/* NAVBAR */}
      <Navbar
        search={search}
        setSearch={setSearch}
        tag={tag}
        setTag={setTag}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        handleLogout={handleLogout}
      />

      {/* ADD NOTE SECTION */}
      <div className="flex gap-2 mt-4 items-center">

        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border p-2 w-full rounded"
          placeholder="Write note..."
        />

        {/* TAG */}
        <select value={tag} onChange={(e) => setTag(e.target.value)}>
          <option>Default</option>
          <option>Study</option>
          <option>Work</option>
          <option>Personal</option>
        </select>

        {/* COLOR PICKER */}
        <input
          type="color"
          value={noteColor}
          onChange={(e) => setNoteColor(e.target.value)}
          className="w-10 h-10 cursor-pointer"
        />

        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* NOTES LIST */}
      <div id="notes_container" className="flex flex-wrap gap-5 justify-between mt-8 p-2 h-90 overflow-auto">

        {sortedNotes.map((n) => (
          <div
            key={n.id}
            className="p-3 rounded shadow w-72 h-50"
            style={{ backgroundColor: n.color || "#86efac" }}
          >

            {/* HEADER */}
            <div className="flex justify-between font-bold">
              <span>{n.tag}</span>

              <div className="flex gap-2">
                <button onClick={() => togglePin(n.id, n.pinned)}>📌</button>
                <button onClick={() => deleteNote(n.id)}>🗑</button>
                <button onClick={() => editNote(n.id, n.text)}>✏️</button>
                <button onClick={() => shareNote(n.id)}>🔗</button>
              </div>
            </div>

            {/* TEXT */}
            <SmartText text={n.text} />

          </div>
        ))}

      </div>

    </div>
  );
};

export default NotesPage;