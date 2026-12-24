import React from "react";
import { useState } from "react";
import { DIFFICULTY } from "../utils/game";

function EditForm({ task, showDifficulty, onSave, onDelete, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [difficulty, setDifficulty] = useState(task.difficulty);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({ ...task, title: title.trim(), difficulty });
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Task title"
        maxLength={120}
        autoFocus
        required
      />
      {showDifficulty && (
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Difficulty">
          {Object.entries(DIFFICULTY).map(([id, d]) => (
            <option key={id} value={id}>{d.label}</option>
          ))}
        </select>
      )}
      <div className="button-group">
        <button type="submit" className="primary-btn">Save</button>
        <button type="button" className="ghost-btn" onClick={onCancel}>Cancel</button>
        <button type="button" className="ghost-btn danger" onClick={onDelete}>Delete</button>
      </div>
    </form>
  );
}

export default EditForm;
