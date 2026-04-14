import { db, auth } from "../firebase/firebaseConfig";
import { collection, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";

const notesRef = collection(db, "notes");

export const addNoteService = async (note, tag) => {
  return await addDoc(notesRef, {
    text: note,
    userId: auth.currentUser.uid,
    pinned: false,
    tag,
    createdAt: new Date()
  });
};

export const deleteNoteService = async (id) => {
  return await deleteDoc(doc(db, "notes", id));
};

export const togglePinService = async (id, currentStatus) => {
  return await updateDoc(doc(db, "notes", id), {
    pinned: !currentStatus
  });
};

export const editNoteService = async (id, text) => {
  return await updateDoc(doc(db, "notes", id), {
    text
  });
};