import PenaltyArtwork from "./PenaltyArtwork.jsx";
import "../styles/penalty.css";

function PenaltyCard({ onSelect }) {
  return (
    <button
      className="game-card game-card--penalty"
      type="button"
      onClick={onSelect}
    >
      <span className="game-card__status">
        <span className="game-card__status-dot" />
        25 playing
      </span>
      <span className="game-card__panel">
        <span className="game-card__badge">1WIN GAMES</span>
        <span className="game-card__title">PENALTY</span>
        <PenaltyArtwork />
        <span className="game-card__shine" />
      </span>
      <span className="game-card__footer">
        <span>
          <strong>Penalty</strong>
          <span>Football goal demo</span>
        </span>
        <span className="game-card__play" aria-hidden="true">
          →
        </span>
      </span>
    </button>
  );
}

export default PenaltyCard;
