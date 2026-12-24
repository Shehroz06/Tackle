import React from "react";
import { DAILY_GOAL, XP_PER_LEVEL } from "../utils/game";

function QuestPanel({ stats, profile, onEditProfile }) {
  const { xp, level, levelXp, streak, today, badges } = stats;

  return (
    <section className="panel quest-panel" aria-label="Your progress">
      <div className="level-row">
        <button
          type="button"
          className="level-avatar-button"
          onClick={onEditProfile}
          aria-label={`Edit profile for ${profile.name.trim() || "your account"}`}
          title="Edit profile"
        >
          <span
            className="level-avatar-ring"
            style={{ "--progress": `${(levelXp / XP_PER_LEVEL) * 100}%` }}
            role="progressbar"
            aria-label="Progress to next level"
            aria-valuemin={0}
            aria-valuemax={XP_PER_LEVEL}
            aria-valuenow={levelXp}
          >
            <span>{profile.name.trim().charAt(0).toUpperCase() || "?"}</span>
          </span>
        </button>
        <div className="level-info">
          <strong>{profile.name.trim() || "Your Name"}</strong>
          <span>Level {level} · {xp} XP</span>
          <small>{XP_PER_LEVEL - levelXp} XP to level {level + 1}</small>
        </div>
      </div>

      <div className="stat-row">
        <div>
          <strong>🔥 {streak}</strong>
          <small>Day Streak</small>
        </div>
        <div>
          <strong>🎯 {Math.min(today, DAILY_GOAL)}/{DAILY_GOAL}</strong>
          <small>{today >= DAILY_GOAL ? "Daily Goal Met!" : "Daily Goal"}</small>
        </div>
      </div>

      <ul className="badges">
        {badges.map((b) => (
          <li key={b.name} className={b.earned ? "earned" : ""} title={b.hint}>
            <span aria-hidden="true">{b.earned ? "🏆" : "🔒"}</span>
            {b.name}
            <small>{b.hint}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default QuestPanel;
