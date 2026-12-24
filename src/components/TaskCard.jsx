import React from "react";
import { useState } from "react";
import EditForm from "./EditForm";
import { DIFFICULTY } from "../utils/game";

function TaskCard({ task, quest, onUpdate, onToggle, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <li className="task-card editing">
        <EditForm
          task={task}
          showDifficulty={quest}
          onSave={(updated) => {
            onUpdate(updated);
            setIsEditing(false);
          }}
          onDelete={() => onDelete(task.id)}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className={`task-card ${task.done ? "done" : ""} ${task.difficulty}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? "not done" : "done"}`}
      />

      {quest ? (
        <span className="task-title">{task.title}</span>
      ) : (
        <>
          <button type="button" className="task-title as-button" onClick={() => setIsEditing(true)}>
            {task.title}
          </button>
          <button
            type="button"
            className="chip danger"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete "${task.title}"`}
          >
            ×
          </button>
        </>
      )}

      {quest && (
        <div className="task-meta">
          <span className="xp-tag">
            {DIFFICULTY[task.difficulty].label} · {DIFFICULTY[task.difficulty].xp} XP
          </span>
          <button type="button" className="chip" onClick={() => setIsEditing(true)}>Edit</button>
          <button type="button" className="chip danger" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      )}
    </li>
  );
}

export default TaskCard;
