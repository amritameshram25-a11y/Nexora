const directions = [
  { direction: "up", label: "Move up", symbol: "↑" },
  { direction: "left", label: "Move left", symbol: "←" },
  { direction: "down", label: "Move down", symbol: "↓" },
  { direction: "right", label: "Move right", symbol: "→" },
];

function MoveControls({ onMove, disabled }) {
  return (
    <div className="merge-moves" role="group" aria-label="Move tiles">
      {directions.map(({ direction, label, symbol }) => (
        <button
          className="merge-moves__button"
          type="button"
          aria-label={label}
          disabled={disabled}
          key={direction}
          onClick={() => onMove(direction)}
        >
          {symbol}
        </button>
      ))}
    </div>
  );
}

export default MoveControls;
