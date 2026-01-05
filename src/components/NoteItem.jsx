import './NoteItem.css';

function NoteItem({ note, onDelete }) {
  return (
    <div className="note-item" style={{ backgroundColor: note.color }}>
      <p className="note-text">{note.text}</p>
      <div className="note-footer">
        <span className="note-date">{note.createdAt}</span>
        <button
          className="delete-btn"
          onClick={() => onDelete(note.id)}
          title="Notu Sil"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />
            <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
