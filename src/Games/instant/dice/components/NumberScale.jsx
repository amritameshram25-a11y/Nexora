import ResultBadge from "./ResultBadge.jsx";

function NumberScale({ target, result, reachedTarget, onTargetChange }) {
  const markerValue = result ?? target;
  const markerPosition = ((markerValue - 1) / 99) * 100;

  return (
    <section
      className="number-scale number-scale--board"
      aria-label="Number scale from 1 to 100"
    >
      <div className="number-scale__canvas">
        <div className="number-scale__field">
          <div className="number-scale__zone number-scale__zone--low" />
          <div className="number-scale__zone number-scale__zone--high" />
          <div className="number-scale__center-divider" aria-hidden="true" />
          <div
            className="number-scale__marker"
            style={{ left: `${markerPosition}%` }}
          >
            <ResultBadge
              result={markerValue}
              reachedTarget={result !== null && reachedTarget}
              label={result === null ? "TARGET" : "RESULT"}
            />
            <span className="number-scale__stem" />
          </div>

          <div className="number-scale__slider-card">
            <div className="number-scale__labels" aria-hidden="true">
              <span>1</span>
              <span>50</span>
              <span>100</span>
            </div>
            <div className="number-scale__rail">
              <span className="number-scale__rail-low" />
              <span className="number-scale__rail-high" />
              <span
                className="number-scale__handle"
                style={{ left: `${markerPosition}%` }}
                aria-hidden="true"
              >
                <span>‹</span>
                <span>›</span>
              </span>
              <input
                className="number-scale__range"
                type="range"
                min="1"
                max="100"
                value={markerValue}
                onChange={(event) => onTargetChange(event.target.value)}
                aria-label={`Move number marker, currently ${markerValue}`}
              />
            </div>
            <p className="number-scale__hint" aria-live="polite">
              {result === null
                ? "Drag the marker to set your target"
                : "Generated number"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NumberScale;
