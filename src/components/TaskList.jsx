import React from "react";
import { useState } from "react";
import TaskCard from "./TaskCard";
import { DIFFICULTY } from "../utils/game";

const FILTERS = {
  All: () => true,
  "To do": (t) => !t.done,
  Done: (t) => t.done
};

function TaskList({ mode, tasks, onAdd, onUpdate, onToggle, onDelete }) {
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [filter, setFilter] = useState("All");
  const quest = mode === "quest";

  // Minimal mode has no filter buttons, so it always shows everything.
  const visible = quest ? tasks.filter(FILTERS[filter]) : tasks;
  const doneCount = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? (doneCount / tasks.length) * 100 : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd(title.trim(), quest ? difficulty : "easy");
    setTitle("");
    setFilter("All");
  };

  return (
    <section className="panel task-panel" aria-label="Tasks">
      <form className="add-row" onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={quest ? "Name your next quest" : "New task"}
          aria-label="Task title"
          maxLength={120}
        />
        {quest && (
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Difficulty">
            {Object.entries(DIFFICULTY).map(([id, d]) => (
              <option key={id} value={id}>{d.label} +{d.xp} XP</option>
            ))}
          </select>
        )}
        <button type="submit" className="primary-btn" aria-label="Add task">
          {quest ? "Add quest" : "+"}
        </button>
      </form>

      {quest && (
        <div className="toolbar">
          {Object.keys(FILTERS).map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {visible.length ? (
        <ul className="task-list">
          {visible.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              quest={quest}
              onUpdate={onUpdate}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      ) : (
        <p className="empty-state">{tasks.length ? "Nothing here." : "No tasks yet."}</p>
      )}

      <div className="list-footer">
        <div className="bar" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
        <span>{doneCount} of {tasks.length} done</span>
      </div>
    </section>
  );
}

export default TaskList;
