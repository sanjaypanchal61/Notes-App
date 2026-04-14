const GroupNotesByDate = (notes) => {
    const grouped = {};
  
    notes.forEach((note) => {
      const date = new Date(note.createdAt?.seconds ? note.createdAt.seconds * 1000 : note.createdAt);
      const today = new Date().toDateString();
      const noteDate = date.toDateString();
  
      let key = "Older";
  
      if (noteDate === today) key = "Today";
  
      grouped[key] = grouped[key] || [];
      grouped[key].push(note);
    });
  
    return grouped;
  };
  
  export default GroupNotesByDate;