import InstantDoubleArtwork from "./InstantDoubleArtwork.jsx";
import "../styles/instant-double.css";

function InstantDoubleCard({ onSelect }) {
  return (
    <button
      className="game-card game-card--instant-double"
      type="button"
      onClick={onSelect}
    >
      <span className="game-card__status">
        <span className="game-card__status-dot" />
        FIRST SCREEN PREVIEW
      </span>
      <span className="game-card__panel">
        <span className="game-card__badge">NEXORA GAMES</span>
        <span className="game-card__title">
          INSTANT
          <br />
          DOUBLE
        </span>
        <InstantDoubleArtwork />
        <span className="game-card__shine" />
      </span>
      <span className="game-card__footer">
        <span>
          <strong>Instant Double</strong>
          <span>First screen preview</span>
        </span>
        <span className="game-card__play" aria-hidden="true">
          →
        </span>
      </span>
    </button>
  );
}

export default InstantDoubleCard;
