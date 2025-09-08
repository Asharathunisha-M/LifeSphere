import React, { useState } from "react";
import { FaTools, FaStickyNote, FaCalculator, FaPlus, FaMinus, FaTimes, FaDivide, FaTrash } from "react-icons/fa";
import "./UtilityToolkit.css";

function UtilityToolkit() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [calcInput, setCalcInput] = useState("");

  const addNote = () => {
    if (newNote.trim() !== "") {
      setNotes([...notes, newNote]);
      setNewNote("");
    }
  };

  const handleCalc = (value) => {
    setCalcInput(calcInput + value);
  };

  const calculate = () => {
    try {
      // ⚠️ Avoid eval in real projects (unsafe). Use a safe math parser instead.
      // For now keeping eval since it's your original logic.
      setCalcInput(eval(calcInput).toString());
    } catch {
      setCalcInput("Error");
    }
  };

  const clearCalc = () => {
    setCalcInput("");
  };

  return (
    <div className="utility-container">
      <h3>
        <FaTools style={{ marginRight: "8px", color: "#38124A" }} /> Utility Toolkit
      </h3>

      {/* Notes Section */}
      <div className="utility-section">
        <h4>
          <FaStickyNote style={{ marginRight: "6px", color: "#EC4186" }} /> Notes
        </h4>
        <input
          type="text"
          placeholder="Write a note..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button onClick={addNote}>Add</button>

        <ul>
          {notes.map((note, index) => (
            <li key={index}>
              {note}{" "}
              <button onClick={() => setNotes(notes.filter((_, i) => i !== index))}>
                <FaTrash style={{ marginLeft: "8px", color: "darkred" }} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Calculator Section */}
      <div className="utility-section">
        <h4>
          <FaCalculator style={{ marginRight: "6px", color: "green" }} /> Calculator
        </h4>
        <input type="text" value={calcInput} readOnly />
        <div className="calc-buttons">
          {["1","2","3"].map((v) => <button onClick={() => handleCalc(v)} key={v}>{v}</button>)}
          <button onClick={() => handleCalc("+")}><FaPlus /></button>

          {["4","5","6"].map((v) => <button onClick={() => handleCalc(v)} key={v}>{v}</button>)}
          <button onClick={() => handleCalc("-")}><FaMinus /></button>

          {["7","8","9"].map((v) => <button onClick={() => handleCalc(v)} key={v}>{v}</button>)}
          <button onClick={() => handleCalc("*")}><FaTimes /></button>

          <button onClick={clearCalc}>C</button>
          <button onClick={() => handleCalc("0")}>0</button>
          <button onClick={calculate}>=</button>
          <button onClick={() => handleCalc("/")}><FaDivide /></button>
        </div>
      </div>
    </div>
  );
}

export default UtilityToolkit;
