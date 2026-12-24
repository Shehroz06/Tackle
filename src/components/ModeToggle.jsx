import React from "react";
import { flushSync } from "react-dom";

const modes = [
  { id: "calm", label: "Minimal", icon: "○" },
  { id: "quest", label: "Power", icon: "✦" }
];

// Download the Quest code early, as soon as the user shows interest.
const preloadQuest = () => {
  import("./QuestPanel");
  import("./Reward");
};

function ModeToggle({ mode, onChange }) {
  const choose = (next, event) => {
    if (next === mode) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reducedMotion) {
      onChange(next);
      return;
    }

    // The new theme grows as a circle from the button that was pressed.
    const box = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--reveal-x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--reveal-y", `${box.top + box.height / 2}px`);
    document.startViewTransition(() => flushSync(() => onChange(next)));
  };

  return (
    <div className="mode-toggle" role="group" aria-label="Display mode">
      {modes.map((m) => (
        <button
          key={m.id}
          type="button"
          aria-pressed={mode === m.id}
          onClick={(e) => choose(m.id, e)}
          onPointerEnter={m.id === "quest" ? preloadQuest : undefined}
          onFocus={m.id === "quest" ? preloadQuest : undefined}
        >
          <span aria-hidden="true">{m.icon}</span> {m.label}
        </button>
      ))}
    </div>
  );
}

export default ModeToggle;
