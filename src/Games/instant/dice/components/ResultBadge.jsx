function ResultBadge({ result, reachedTarget, label = "RESULT" }) {
  return (
    <div
      className={`result-badge${result === null ? " result-badge--empty" : ""}${reachedTarget ? " result-badge--green" : ""}`}
      aria-live="polite"
      aria-label={
        result === null
          ? "No number generated yet"
          : `Generated number ${result}`
      }
    >
      <span className="result-badge__caption">{label}</span>
      <span className="result-badge__number">{result ?? "--"}</span>
    </div>
  );
}

export default ResultBadge;
