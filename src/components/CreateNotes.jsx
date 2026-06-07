import React, { useState } from "react";

function CreateNotes(props) {
  const [note, setNote] = useState({
    heading: "",
    text: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setNote((prevNote) => ({
      ...prevNote,
      [name]: value,
    }));
  }

  function addNote(event) {
    event.preventDefault();
    if (!note.heading.trim() && !note.text.trim()) {
      return;
    }

    props.add(note);
    setNote({
      heading: "",
      text: "",
    });
  }

  return (
    <form className="note-form">
      <input
        name="heading"
        onChange={handleChange}
        placeholder="Title"
        value={note.heading}
      />
      <textarea
        name="text"
        onChange={handleChange}
        placeholder="Take a note..."
        rows="3"
        value={note.text}
      />
      <button type="submit" onClick={addNote}>
        +
      </button>
    </form>
  );
}

export default CreateNotes;
