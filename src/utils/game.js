export const DIFFICULTY = {
  easy: { label: "Easy", xp: 10 },
  medium: { label: "Medium", xp: 20 },
  hard: { label: "Hard", xp: 30 }
};

export const XP_PER_LEVEL = 50;
export const DAILY_GOAL = 3;

const dayKey = (date) => new Date(date).toDateString();

function countStreak(records) {
  const days = new Set(records.map((r) => dayKey(r.completedAt)));
  const cursor = new Date();

  // A streak is still alive if nothing has been finished yet today.
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// All game numbers are calculated from finished tasks, so ticking and
// unticking the same task cannot be used to collect extra XP.
export function getStats(tasks, archive) {
  const records = [...archive, ...tasks.filter((t) => t.done)];
  const xp = records.reduce((sum, r) => sum + DIFFICULTY[r.difficulty].xp, 0);
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const streak = countStreak(records);
  const today = records.filter((r) => dayKey(r.completedAt) === dayKey(Date.now())).length;

  const badges = [
    { name: "First step", hint: "Finish 1 task", earned: records.length >= 1 },
    { name: "High five", hint: "Finish 5 tasks", earned: records.length >= 5 },
    { name: "Heavy lifter", hint: "Finish a hard task", earned: records.some((r) => r.difficulty === "hard") },
    { name: "On fire", hint: "3 day streak", earned: streak >= 3 },
    { name: "Clean sweep", hint: "Finish all of 3 or more tasks", earned: tasks.length >= 3 && tasks.every((t) => t.done) }
  ];

  return { xp, level, levelXp: xp % XP_PER_LEVEL, streak, today, badges };
}
