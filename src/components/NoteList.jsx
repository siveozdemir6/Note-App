import NoteItem from './NoteItem';
import './NoteList.css';

function NoteList({ notes, onDeleteNote }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>Henüz not yok</h3>
        <p>Yeni bir not ekleyerek başlayın!</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDeleteNote} />
      ))}
    </div>
  );
}

export default NoteList;
