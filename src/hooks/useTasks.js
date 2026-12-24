import { useLocalStorage } from "./useLocalStorage";

const starterData = {
  tasks: [
    { id: "task-001", title: "Read the Lab 14 manual", difficulty: "easy", done: false },
    { id: "task-002", title: "Sketch the two layouts", difficulty: "medium", done: false },
    { id: "task-003", title: "Finish the lab report", difficulty: "hard", done: false }
  ],
  // XP records of finished tasks that were later deleted
  archive: []
};

const toRecord = ({ difficulty, completedAt }) => ({ difficulty, completedAt });

export function useTasks() {
  const [data, setData] = useLocalStorage("lab14.data", starterData);

  const addTask = (title, difficulty) => {
    const task = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      difficulty,
      done: false
    };
    setData((d) => ({ ...d, tasks: [...d.tasks, task] }));
  };

  const updateTask = (updated) => {
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) => (t.id === updated.id ? updated : t))
    }));
  };

  const toggleTask = (id) => {
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) =>
        t.id === id
          ? { ...t, done: !t.done, completedAt: t.done ? null : Date.now() }
          : t
      )
    }));
  };

  // Removes matching tasks but keeps the XP already earned from them.
  const removeWhere = (shouldRemove) => {
    setData((d) => ({
      tasks: d.tasks.filter((t) => !shouldRemove(t)),
      archive: [
        ...d.archive,
        ...d.tasks.filter((t) => shouldRemove(t) && t.done).map(toRecord)
      ]
    }));
  };

  return {
    tasks: data.tasks,
    archive: data.archive,
    addTask,
    updateTask,
    toggleTask,
    deleteTask: (id) => removeWhere((t) => t.id === id),
    clearDone: () => removeWhere((t) => t.done)
  };
}
