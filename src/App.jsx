import React, { Suspense, lazy, useContext, useEffect, useLayoutEffect, useState } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { ModeContext } from "./context/ModeContext";
import Login from "./components/Login";
import ModeToggle from "./components/ModeToggle";
import ProfileEditor from "./components/ProfileEditor";
import TaskList from "./components/TaskList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useTasks } from "./hooks/useTasks";
import { DIFFICULTY, getStats, XP_PER_LEVEL } from "./utils/game";
import "./App.css";

// Power-only code is loaded on demand, keeping Minimal mode fast.
const QuestPanel = lazy(() => import("./components/QuestPanel"));
const Reward = lazy(() => import("./components/Reward"));

function Dashboard() {
  const { username, logout } = useContext(AuthContext);
  const { tasks, archive, addTask, updateTask, toggleTask, deleteTask } = useTasks();
  const { mode, setMode } = useContext(ModeContext);
  const [reward, setReward] = useState(null);
  const [profile, setProfile] = useLocalStorage(`lab14.profile.${username}`, {
    name: "Your Name",
    age: ""
  });
  const [focusProfileAfterModeChange, setFocusProfileAfterModeChange] = useState(false);
  const stats = getStats(tasks, archive);
  const quest = mode === "quest";

  // Hide the reward after a short celebration.
  useEffect(() => {
    if (!reward) return;
    const timer = setTimeout(() => setReward(null), 1800);
    return () => clearTimeout(timer);
  }, [reward]);

  useEffect(() => {
    if (!focusProfileAfterModeChange || quest) return;

    document.getElementById("profile-name")?.focus();
    setFocusProfileAfterModeChange(false);
  }, [focusProfileAfterModeChange, quest]);

  const editProfile = () => {
    if (quest) {
      setFocusProfileAfterModeChange(true);
      setMode("calm");
      return;
    }

    document.getElementById("profile-name")?.focus();
  };

  const handleToggle = (id) => {
    const task = tasks.find((t) => t.id === id);
    toggleTask(id);

    if (quest && !task.done) {
      const xp = DIFFICULTY[task.difficulty].xp;
      const next = getStats(tasks, [...archive, { difficulty: task.difficulty, completedAt: Date.now() }]);
      setReward({ xp, level: next.level, levelUp: next.level > stats.level });
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Tackle</h1>
        <ModeToggle
          mode={mode}
          onChange={(next) => {
            setReward(null);
            setMode(next);
          }}
        />
        <div className="account-actions">
          <button
            type="button"
            className="account-profile"
            onClick={editProfile}
            aria-label={`Edit profile for ${profile.name.trim() || "your account"}`}
            title="Edit profile"
          >
            <span className="account-profile-avatar" aria-hidden="true">
              {profile.name.trim().charAt(0).toUpperCase() || "?"}
            </span>
          </button>
          <button type="button" className="ghost-btn logout-btn" onClick={logout} title={`Signed in as ${username}`}>
            Log out
          </button>
        </div>
      </header>

      <main className={quest ? "quest-layout" : "minimal-layout"}>
        {quest && (
          <Suspense fallback={<div className="panel quest-panel">Loading…</div>}>
            <QuestPanel stats={stats} profile={profile} onEditProfile={editProfile} />
          </Suspense>
        )}

        <TaskList
          mode={mode}
          tasks={tasks}
          onAdd={addTask}
          onUpdate={updateTask}
          onToggle={handleToggle}
          onDelete={deleteTask}
        />

        {!quest && <ProfileEditor profile={profile} onChange={setProfile} />}
      </main>

      {reward && (
        <Suspense fallback={null}>
          <Reward reward={reward} />
        </Suspense>
      )}
    </div>
  );
}

function AppContent() {
  const { isLoggedIn } = useContext(AuthContext);
  const [mode, setMode] = useLocalStorage("lab14.mode", "calm");

  useLayoutEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    document.documentElement.dataset.mode = mode;
    if (meta) meta.content = mode === "quest" ? "#10291d" : "#F6F4EE";

    return () => {
      delete document.documentElement.dataset.mode;
      if (meta) meta.content = "#F6F4EE";
    };
  }, [mode]);

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {isLoggedIn ? <Dashboard /> : <Login />}
    </ModeContext.Provider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
