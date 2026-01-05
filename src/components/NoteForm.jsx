import { useState } from 'react';
import './NoteForm.css';

const COLORS = [
  { name: 'Sarı', value: '#fff59d' },
  { name: 'Yeşil', value: '#a5d6a7' },
  { name: 'Mavi', value: '#90caf9' },
  { name: 'Pembe', value: '#f48fb1' },
  { name: 'Mor', value: '#ce93d8' },
  { name: 'Turuncu', value: '#ffcc80' },
];

function NoteForm({ onAddNote }) {
  const [noteText, setNoteText] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (noteText.trim() === '') return;

    onAddNote({
      id: Date.now(),
      text: noteText,
      color: selectedColor,
      createdAt: new Date().toLocaleString('tr-TR'),
    });

    setNoteText('');
    setSelectedColor(COLORS[0].value);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Yeni Not Ekle</h2>

      <textarea
        className="note-textarea"
        placeholder="Notunuzu buraya yazın..."
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        style={{ backgroundColor: selectedColor }}
      />

      <div className="color-picker">
        <span className="color-label">Renk Seçin:</span>
        <div className="color-options">
          {COLORS.map((color) => (
            <button
              key={color.value}
              type="button"
              className={`color-btn ${selectedColor === color.value ? 'selected' : ''}`}
              style={{ backgroundColor: color.value }}
              onClick={() => setSelectedColor(color.value)}
              title={color.name}
            />
          ))}
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Not Ekle
      </button>
    </form>
  );
}

export default NoteForm;
