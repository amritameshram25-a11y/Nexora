const risks = ['low', 'medium', 'high']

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
  })

  return (
    <aside className="crypto-controls" aria-label="Demo game controls">
      <div className="crypto-controls__score">
        <div>
          <span>DEMO POINTS</span>
          <strong>{scoreText}</strong>
        </div>
        <div className="crypto-controls__tools" aria-label="Demo tools">
          <button type="button" aria-label="Sound settings" title="Sound settings">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Zm12-2a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14" /></svg>
          </button>
          <button type="button" aria-label="Quick mode" title="Quick mode">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" /></svg>
          </button>
          <button type="button" aria-label="Demo settings" title="Demo settings">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v3m0 14v3m10-10h-3M5 12H2m17.1-7.1L17 7m-10 10-2.1 2.1m14.2 0L17 17M7 7 4.9 4.9" /></svg>
          </button>
        </div>
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Game mode</span>
        <div className="crypto-controls__segmented" role="group" aria-label="Game mode">
          {['manual', 'auto'].map((gameMode) => (
            <button
              type="button"
              className={mode === gameMode ? 'is-active' : ''}
              aria-pressed={mode === gameMode}
              key={gameMode}
              onClick={() => onModeChange(gameMode)}
            >
              {gameMode === 'manual' ? 'Manual mode' : 'Auto'}
            </button>
          ))}
        </div>
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Round points</span>
        <div className="crypto-controls__goal">
          <strong>{roundPoints.toFixed(2)} <small>pts</small></strong>
          <button type="button" onClick={() => onPointsChange(roundPoints / 2)} disabled={roundPoints <= 0.25}>½</button>
          <button type="button" onClick={() => onPointsChange(roundPoints * 2)} disabled={roundPoints >= 100}>×2</button>
          <button type="button" onClick={() => onPointsChange(100)}>MAX</button>
        </div>
      </div>

      <div className="crypto-controls__section">
        <span className="crypto-controls__label">Risk</span>
        <div className="crypto-controls__segmented crypto-controls__difficulty" role="group" aria-label="Risk level">
          {risks.map((level) => (
            <button
              type="button"
              className={risk === level ? 'is-active' : ''}
              aria-pressed={risk === level}
              key={level}
              onClick={() => onRiskChange(level)}
            >
              {level[0].toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
        <small className="crypto-controls__risk-note">Higher risk can raise the multiplier faster.</small>
      </div>

      <div className="crypto-controls__actions">
        {roundOver ? (
          <button className="crypto-controls__start" type="button" onClick={onNewRound}>
            New round
          </button>
        ) : (
          <div className="crypto-controls__next">
            {mode === 'manual' && (
              <span className="crypto-controls__tooltip" role="tooltip">
                The next step may increase the multiplier
              </span>
            )}
            <button
              className="crypto-controls__start"
              type="button"
              onClick={onNextStep}
              disabled={mode === 'auto'}
            >
              {mode === 'auto' ? 'Auto running…' : 'Next step'}
            </button>
          </div>
        )}
        {roundOver ? (
          <p className="crypto-controls__round-result">
            {endedReason === 'collected'
              ? `Collected ${potentialPoints.toFixed(2)} demo points.`
              : endedReason === 'hazard'
                ? 'A hazard ended this round. No points were collected.'
                : 'Round complete. Start a new round to play again.'}
          </p>
        ) : (
          <button
            className="crypto-controls__collect"
            type="button"
            onClick={onCollect}
            disabled={!canCollect || mode === 'auto'}
          >
            Collect {potentialPoints.toFixed(2)} demo points
          </button>
        )}
      </div>
      <p className="crypto-controls__note">Points are for this demo only. No real money or wallet.</p>
    </aside>
  )
}

export default CryptoMergeControls
