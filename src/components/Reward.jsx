import React from "react";
import { useMemo } from "react";

const COLORS = ["#72b889", "#b5d68a", "#ffd23f", "#3f8f68", "#d4e8a4"];

function Reward({ reward }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        "--dx": `${(Math.random() - 0.5) * 90}vw`,
        "--dy": `${Math.random() * 70 - 20}vh`,
        "--turn": `${Math.random() * 720}deg`,
        background: COLORS[i % COLORS.length]
      })),
    [reward]
  );

  return (
    <>
      <div className="confetti" aria-hidden="true">
        {pieces.map((style, i) => (
          <i key={i}           style={style} />
        ))}
      </div>
      <div className="toast" role="status">
        {reward.levelUp ? `Level up! You reached level ${reward.level}` : `+${reward.xp} XP`}
      </div>
    </>
  );
}

export default Reward;
