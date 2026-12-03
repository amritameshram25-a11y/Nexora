import SoundControls from "../../../shared/audio/SoundControls.jsx";
const risks = ["low", "medium", "high"];

function CryptoMergeControls({
  score,
  roundPoints,
  risk,
  mode,
  onPointsChange,
  onRiskChange,
  onModeChange,
  onNextStep,
  onCollect,
  onNewRound,
  canCollect,
  roundOver,
  endedReason,
  potentialPoints,
}) {
  const scoreText = score.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <aside className="crypto-controls" aria-label="Demo game controls">
      <div className="crypto-controls__score">
        <div>
          <span>DEMO POINTS</span>
          <strong>{scoreText}</strong>
        </div>
        <SoundControls />
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Game mode</span>
        <div
          className="crypto-controls__segmented"
          role="group"
          aria-label="Game mode"
        >
          {["manual", "auto"].map((gameMode) => (
            <button
              type="button"
              className={mode === gameMode ? "is-active" : ""}
              aria-pressed={mode === gameMode}
              key={gameMode}
              onClick={() => onModeChange(gameMode)}
            >
              {gameMode === "manual" ? "Manual mode" : "Auto"}
            </button>
          ))}
        </div>
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Round points</span>
        <div className="crypto-controls__goal">
          <strong>
            {roundPoints.toFixed(2)} <small>pts</small>
          </strong>
          <button
            type="button"
            onClick={() => onPointsChange(roundPoints / 2)}
            disabled={roundPoints <= 0.25}
          >
            ½
          </button>
          <button
            type="button"
            onClick={() => onPointsChange(roundPoints * 2)}
            disabled={roundPoints >= 100}
          >
            ×2
          </button>
          <button type="button" onClick={() => onPointsChange(100)}>
            MAX
          </button>
        </div>
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Risk</span>
        <div
          className="crypto-controls__segmented crypto-controls__difficulty"
          role="group"
          aria-label="Risk level"
        >
          {risks.map((level) => (
            <button
              type="button"
              className={risk === level ? "is-active" : ""}
              aria-pressed={risk === level}
              key={level}
              onClick={() => onRiskChange(level)}
            >
              {level[0].toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
        <small className="crypto-controls__risk-note">
          Higher risk can raise the multiplier faster.
        </small>
      </div>

      <div className="crypto-controls__actions">
        {roundOver ? (
          <button
            className="crypto-controls__start"
            type="button"
            onClick={onNewRound}
          >
            New round
          </button>
        ) : (
          <div className="crypto-controls__next">
            {mode === "manual" && (
              <span className="crypto-controls__tooltip" role="tooltip">
                The next step may increase the multiplier
              </span>
            )}
            <button
              className="crypto-controls__start"
              type="button"
              onClick={onNextStep}
              disabled={mode === "auto"}
            >
              {mode === "auto" ? "Auto running…" : "Next step"}
            </button>
          </div>
        )}
        {roundOver ? (
          <p className="crypto-controls__round-result">
            {endedReason === "collected"
              ? `Collected ${potentialPoints.toFixed(2)} demo points.`
              : endedReason === "hazard"
                ? "A hazard ended this round. No points were collected."
                : "Round complete. Start a new round to play again."}
          </p>
        ) : (
          <button
            className="crypto-controls__collect"
            type="button"
            onClick={onCollect}
            disabled={!canCollect || mode === "auto"}
          >
            Collect {potentialPoints.toFixed(2)} demo points
          </button>
        )}
      </div>
      <p className="crypto-controls__note">
        Points are for this demo only. No real money or wallet.
      </p>
    </aside>
  );
}

export default CryptoMergeControls;
