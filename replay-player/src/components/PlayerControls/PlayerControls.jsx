import React, { useRef, useEffect, useState } from "react";

export default function PlayerControls({
  onPlay,
  onPause,
  onSeek,
  currentIndex,
  totalEvents,
}) {
  const barRef = useRef(null);
  const [fillPercent, setFillPercent] = useState(0);

  useEffect(() => {
    if (!totalEvents || totalEvents === 0) return;
    const percent = ((currentIndex + 1) / totalEvents) * 100;
    setFillPercent(percent);
  }, [currentIndex, totalEvents]);

  const handleClick = (e) => {
    if (!barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    onSeek(percent);
  };

  return (
    <div className="w-full flex items-center gap-4 bg-gray-900 p-4 rounded-lg shadow-md">
      <button
        className="text-white bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-md"
        onClick={onPlay}
      >
        ▶️
      </button>
      <button
        className="text-white bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-md"
        onClick={onPause}
      >
        ⏸
      </button>

      <div
        className="flex-1 h-2 bg-gray-600 rounded cursor-pointer relative"
        ref={barRef}
        onClick={handleClick}
      >
        <div
          style={{
            ...styles.progressFill,
            width: `${fillPercent}%`,
          }}
        />
      </div>

      <div style={styles.percentLabel}>{Math.floor(fillPercent)}%</div>
    </div>
  );
}

const styles = {

  progressFill: {
    height: "100%",
    background: "#22c55e",
    borderRadius: "4px",
    transition: "width 0.2s linear",
  },
  percentLabel: {
    width: "40px",
    textAlign: "center",
    color: "#fff",
    fontSize: "14px",
  },
};
