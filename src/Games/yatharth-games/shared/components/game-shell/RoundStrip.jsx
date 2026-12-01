const samples = [
  1.58, 1.15, 1.45, 11.85, 4.47, 1.41, 5.1, 16.81, 2.13, 2.12, 2.83,
];
export default function RoundStrip({ rounds = [], flight = false, onHistory }) {
  const values = rounds.length
    ? rounds.slice(0, 30)
    : samples.map((multiplier, index) => ({
        id: `sample-${index}`,
        multiplier,
        sample: true,
      }));
  return (
    <div className="rg-round-strip">
      <button
        className="rg-strip-info"
        onClick={onHistory}
        aria-label="Open previous round details"
      >
        ?
      </button>
      <div
        className="rg-round-values"
        aria-label={
          rounds.length
            ? flight
              ? "Previous crash multipliers"
              : "Previous payout multipliers"
            : "Example multipliers, sample preview"
        }
      >
        {values.map((item) => (
          <button
            key={item.id}
            className={`rg-round-chip ${item.multiplier >= 10 ? "is-gold" : item.multiplier >= 2 ? "is-purple" : "is-blue"}`}
            onClick={onHistory}
            title={
              item.sample
                ? "Sample multiplier, not a live round"
                : flight
                  ? "Completed demo crash multiplier"
                  : "Completed demo payout / stake"
            }
          >
            {item.multiplier.toFixed(2)}×
          </button>
        ))}
      </div>
      <button
        className="rg-clock"
        onClick={onHistory}
        aria-label="Previous bets history"
      >
        ◷
      </button>
    </div>
  );
}
