function GameControls({
  target,
  result,
  mode,
  onTargetChange,
  onModeChange,
  onGenerate,
  onReset,
}) {
  const reachedTarget = result !== null && result >= target;
  const matchCount = 101 - target;

  return (
    <aside className="game-controls" aria-labelledby="controls-title">
      <div className="game-controls__topbar">
        <div className="game-controls__brand">
          <span className="game-controls__brand-mark" aria-hidden="true">
            N
          </span>
          <span>
            <strong>NEXORA</strong>
            <small>Number demo</small>
          </span>
        </div>
        <span className="game-controls__demo-tag">DEMO ONLY</span>
      </div>

      <div className="game-controls__metrics">
        <div className="game-controls__range-metric">
          <span>Number range</span>
          <strong>1–100</strong>
        </div>

        <div className="target-control">
          <label className="control-label" htmlFor="target-number">
            Target
          </label>
          <div className="target-control__value">
            <input
              id="target-number"
              type="number"
              min="1"
              max="100"
              value={target}
              onChange={(event) => onTargetChange(event.target.value)}
              aria-describedby="target-hint"
            />
          </div>
        </div>

        <div className="game-controls__chance">
          <span>Chance</span>
          <strong>{matchCount}%</strong>
          <small>of 100 outcomes</small>
        </div>

        <div className="target-control__slider">
          <label className="control-label" htmlFor="target-range">
            Number range
          </label>
          <input
            id="target-range"
            className="target-control__range"
            type="range"
            min="1"
            max="100"
            value={target}
            onChange={(event) => onTargetChange(event.target.value)}
            aria-label={`Target number ${target}`}
            aria-describedby="target-hint"
            style={{ "--range-progress": `${((target - 1) / 99) * 100}%` }}
          />
          <div className="target-control__range-labels" id="target-hint">
            <span>1</span>
            <span>100</span>
          </div>
        </div>
      </div>

      <div className="control-actions">
        <button
          className="button button--secondary button--reset"
          type="button"
          onClick={onReset}
          aria-label="Reset demo"
          title="Reset demo"
        >
          <span aria-hidden="true">↻</span>
        </button>
        <button
          className="button button--primary"
          type="button"
          onClick={onGenerate}
          disabled={mode === "auto"}
        >
          <span className="button__dice" aria-hidden="true">
            ⚄
          </span>
          {mode === "auto" ? "Auto rolling…" : "Generate number"}
        </button>
      </div>

      <div className="last-result" aria-live="polite">
        <span className="last-result__label">RESULT CHECK</span>
        {result === null ? (
          <span className="last-result__empty">Ready to roll</span>
        ) : (
          <div className="last-result__detail">
            <strong>{result}</strong>
            <span
              className={
                reachedTarget
                  ? "last-result__status is-success"
                  : "last-result__status"
              }
            >
              {reachedTarget ? "At or above target" : "Below target"}
            </span>
          </div>
        )}
        <p className="game-controls__probability">
          {matchCount} of 100 numbers meet or exceed {target}.
        </p>
      </div>

      <div className="mode-control">
        <span className="control-label">Game mode</span>
        <div className="mode-switch" role="group" aria-label="Roll mode">
          <button
            type="button"
            className={
              mode === "manual"
                ? "mode-switch__option is-active"
                : "mode-switch__option"
            }
            onClick={() => onModeChange("manual")}
            aria-pressed={mode === "manual"}
          >
            Manual
          </button>
          <button
            type="button"
            className={
              mode === "auto"
                ? "mode-switch__option is-active"
                : "mode-switch__option"
            }
            onClick={() => onModeChange("auto")}
            aria-pressed={mode === "auto"}
          >
            <span className="mode-switch__pulse" />
            Auto
          </button>
        </div>
      </div>

      <div className="game-controls__footer">
        <strong>NEXORA</strong>
        <span>Educational demo · random numbers</span>
      </div>
    </aside>
  );
}

export default GameControls;
