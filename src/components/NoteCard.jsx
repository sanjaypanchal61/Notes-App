const NoteCard = ({ n, togglePin, deleteNote, editNote }) => {
    return (
      <div className="bg-green-300 p-3 rounded w-64">
  
        <div className="flex justify-between">
          <span>{n.tag}</span>
  
          <div className="flex gap-2">
            <button onClick={() => togglePin(n.id, n.pinned)}>📌</button>
            <button onClick={() => deleteNote(n.id)}>🗑</button>
            <button onClick={() => editNote(n.id, n.text)}>✏</button>
          </div>
        </div>
  
        <p className="mt-2">{n.text}</p>
      </div>
    );
  };
  
  export default NoteCard;