import React from "react";

function Note(props) {
  function clickButton() {
    props.onDelete(props.id);
  }

  return (
    <div className="box">
      <h1>{props.heading}</h1>
      <p>{props.text}</p>
      <button type="button" onClick={clickButton}>
        -
      </button>
    </div>
  );
}

export default Note;
