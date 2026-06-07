import React, { useState } from "react";
import Header from "./components/Header";
import Note from "./components/Note";
import CreateNotes from "./components/CreateNotes";

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(newNote) {
    setNotes((oldNotes) => [...oldNotes, newNote]);
  }

  function removeNote(id) {
    setNotes((oldNotes) => oldNotes.filter((_, index) => index !== id));
  }

  return (
    <div>
      <Header />
      <CreateNotes add={addNote} />
      {notes.map((noteContent, serial) => (
        <Note
          key={serial}
          id={serial}
          heading={noteContent.heading}
          text={noteContent.text}
          onDelete={removeNote}
        />
      ))}
    </div>
  );
}

export default App;
