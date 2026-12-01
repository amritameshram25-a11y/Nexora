import { money } from "../../demo-engine.js";
export default function DualBetPanel({
  index,
  config,
  slot,
  phase,
  multiplier,
  onChange,
  onBet,
  onCashout,
  onCancel,
  onStopAuto,
}) {
  const pending = slot.status === "queued" || slot.status === "active";
  const active = slot.status === "active";
  function adjust(direction) {
    const amount = Number(config.stake) || 1;
    onChange({
      stake: Math.min(
        1000,
        Math.max(1, Math.round((amount + direction) * 100) / 100),
      ).toFixed(2),
    });
  }
  const label = `Bet panel ${index + 1}`;
  return (
    <section className="rg-bet-panel" aria-label={label}>
      <div className="rg-auto-row">
        <label>
          <input
            type="checkbox"
            checked={config.auto}
            disabled={pending || slot.autoLeft > 0}
            onChange={(event) => onChange({ auto: event.target.checked })}
          />
          Autobet
        </label>
        <label>
          <input
            type="checkbox"
            checked={config.autoCashout}
            disabled={pending}
            onChange={(event) =>
              onChange({ autoCashout: event.target.checked })
            }
          />
          Autowithdrawal
        </label>
        <label className="rg-auto-target">
          <span className="sr-only">{label} auto cash-out target</span>
          <span>×</span>
          <input
            aria-label={`${label} auto cash-out target`}
            type="number"
            min="1.01"
            max="12"
            step="0.01"
            disabled={pending || !config.autoCashout}
            value={config.target}
            onChange={(event) => onChange({ target: event.target.value })}
          />
        </label>
      </div>
      {config.auto && (
        <div className="rg-auto-count">
          <label>
            Auto rounds{" "}
            <select
              aria-label={`${label} auto round count`}
              value={config.rounds}
              disabled={pending || slot.autoLeft > 0}
              onChange={(event) =>
                onChange({ rounds: Number(event.target.value) })
              }
            >
              {[2, 3, 5, 10].map((count) => (
                <option value={count} key={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>
          <span>
            {slot.autoLeft > 0
              ? `${slot.autoLeft} more queued`
              : "Starts when you press BET"}
          </span>
          {slot.autoLeft > 0 && <button onClick={onStopAuto}>Stop auto</button>}
        </div>
      )}
      <div className="rg-bet-main">
        <div className="rg-amount-controls">
          <div className="rg-amount-input">
            <button
              aria-label={`${label} decrease stake`}
              disabled={pending}
              onClick={() => adjust(-1)}
            >
              −
            </button>
            <label>
              <span className="sr-only">{label} stake</span>
              <input
                aria-label={`${label} stake`}
                type="number"
                min="1"
                max="1000"
                step="0.01"
                value={config.stake}
                disabled={pending}
                onChange={(event) => onChange({ stake: event.target.value })}
              />
            </label>
            <button
              aria-label={`${label} increase stake`}
              disabled={pending}
              onClick={() => adjust(1)}
            >
              +
            </button>
          </div>
          <div className="rg-quick-stakes">
            {[1, 25, 100, 1000].map((value) => (
              <button
                disabled={pending}
                onClick={() => onChange({ stake: String(value) })}
                key={value}
              >
                {value === 1000 ? "1K" : value}
              </button>
            ))}
          </div>
        </div>
        <button
          className={`rg-bet-action ${active ? "is-cashout" : slot.status === "queued" ? "is-queued" : ""}`}
          onClick={
            active ? onCashout : slot.status === "queued" ? onCancel : onBet
          }
        >
          {active ? (
            <>
              <small>CASH OUT</small>
              {money(slot.stake * multiplier)}
            </>
          ) : slot.status === "queued" ? (
            <>
              <small>
                {phase === "waiting" ? "BET ACCEPTED" : "NEXT ROUND"}
              </small>
              Cancel
            </>
          ) : (
            <>
              BET<small>{money(Number(config.stake) || 0)} credits</small>
            </>
          )}
        </button>
      </div>
      <div
        className={`rg-panel-status ${config.error ? "is-error" : ""}`}
        role="status"
      >
        {config.error ||
          (active
            ? `${slot.stake.toFixed(2)} credits · Live at ${multiplier.toFixed(2)}×`
            : slot.status === "queued"
              ? "Stake reserved. Waiting for takeoff."
              : slot.status === "won"
                ? `Collected ${money(slot.payout)} credits`
                : slot.status === "lost"
                  ? "Round ended · Stake lost"
                  : "Ready · Demo credits only")}
      </div>
    </section>
  );
}
