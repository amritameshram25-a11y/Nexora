import { useId } from "react";
export default function StakeInput({ value, onChange, disabled, balance }) {
  const id = useId();
  const adjust = (factor) => {
    const current = Number(value);
    const next = Math.max(
      1,
      Math.min(
        1000,
        balance,
        (Number.isFinite(current) ? current : 10) * factor,
      ),
    );
    onChange((Math.round(next * 100) / 100).toFixed(2));
  };
  return (
    <div className="yg-stake">
      <label htmlFor={id}>
        Stake <span>Demo credits</span>
      </label>
      <div className="yg-stake-row">
        <input
          id={id}
          type="number"
          min="1"
          max={Math.min(1000, balance)}
          step="0.01"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
        <button
          aria-label="Halve stake"
          disabled={disabled}
          onClick={() => adjust(0.5)}
        >
          ½
        </button>
        <button
          aria-label="Double stake"
          disabled={disabled}
          onClick={() => adjust(2)}
        >
          2×
        </button>
      </div>
      <div className="yg-presets">
        {[10, 50, 100, 500].map((amount) => (
          <button
            key={amount}
            disabled={disabled || amount > balance}
            onClick={() => onChange(String(amount))}
          >
            {amount}
          </button>
        ))}
      </div>
    </div>
  );
}
