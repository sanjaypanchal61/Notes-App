import { useState, useEffect } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import { collection, getDocs, query } from "firebase/firestore";

const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const notesRef = collection(db, "notes");

  const fetchNotes = async () => {
    if (!auth.currentUser) return;

    const q = query(notesRef);
    const data = await getDocs(q);

    const result = data.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    const filtered = result.filter(
      (n) =>
        n.userId === auth.currentUser.uid ||
        n.sharedWith?.includes(auth.currentUser.email)
    );

    setNotes(filtered);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return { notes, fetchNotes };
};

export default useNotes;