import { useEffect, useRef, useState } from "react";
import { DIFFICULTIES } from "../hooks/useTowersClimb.js";

function GemIcon() {
  return (
    <svg
      className="tower-difficulty__gem"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M3.3 2.5h9.4L15 6l-7 8-7-8 2.3-3.5Z" />
      <path d="m3.3 2.5 2 3.5L8 14l2.7-8 2-3.5M1 6h14M5.3 6 8 2.5 10.7 6" />
    </svg>
  );
}

function MineIcon() {
  return (
    <svg
      className="tower-difficulty__mine"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M9.8 2.8 12 1.5l1 1.2-2.6 1.5" />
      <path d="M7.8 4.1c-2.5 0-4.4 2-4.4 4.5a4.5 4.5 0 1 0 8.9 0c0-2.4-1.9-4.5-4.5-4.5Z" />
      <path d="M2.1 3.2 1 2.1m3.3-.4L4 0" />
    </svg>
  );
}

function DifficultySelect({ difficulty, disabled, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Escape") setIsOpen(false);
  }

  return (
    <div
      className="tower-difficulty"
      ref={containerRef}
      onKeyDown={handleKeyDown}
    >
      <span className="tower-play__field-label">Difficulty</span>
      <button
        className="tower-difficulty__trigger"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        disabled={disabled}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{difficulty[0].toUpperCase() + difficulty.slice(1)}</span>
        <svg
          className={isOpen ? "is-open" : ""}
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="m3 6 5 5 5-5" />
        </svg>
      </button>
      {isOpen && (
        <div
          className="tower-difficulty__menu"
          role="listbox"
          aria-label="Difficulty options"
        >
          {Object.entries(DIFFICULTIES).map(([level, config]) => {
            const safeLabel = `${config.safeTiles} safe tile${config.safeTiles === 1 ? "" : "s"}`;
            const mineLabel = `${config.mines} mine${config.mines === 1 ? "" : "s"}`;
            return (
              <button
                className={`tower-difficulty__option${difficulty === level ? " is-selected" : ""}`}
                type="button"
                role="option"
                aria-selected={difficulty === level}
                key={level}
                aria-label={`${level}, ${safeLabel}, ${mineLabel}`}
                onClick={() => {
                  onChange(level);
                  setIsOpen(false);
                }}
              >
                <span>{level[0].toUpperCase() + level.slice(1)}</span>
                <span className="tower-difficulty__icons" aria-hidden="true">
                  {Array.from({ length: config.safeTiles }, (_, index) => (
                    <GemIcon key={`gem-${index}`} />
                  ))}
                  {Array.from({ length: config.mines }, (_, index) => (
                    <MineIcon key={`mine-${index}`} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DifficultySelect;
