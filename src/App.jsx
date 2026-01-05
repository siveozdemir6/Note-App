import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import SearchFilter from './components/SearchFilter';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (newNote) => {
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleDeleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Not Defteri</h1>
        <p>Notlarınızı kaydedin ve düzenleyin</p>
      </header>

      <main className="app-main">
        <div className="app-sidebar">
          <NoteForm onAddNote={handleAddNote} />
        </div>

        <div className="app-content">
          <SearchFilter searchTerm={searchTerm} onSearchChange={setSearchTerm} />

          {searchTerm && (
            <p className="search-results">
              "{searchTerm}" için {filteredNotes.length} sonuç bulundu
            </p>
          )}

          <NoteList notes={filteredNotes} onDeleteNote={handleDeleteNote} />
        </div>
      </main>
    </div>
  );
}

export default App;
