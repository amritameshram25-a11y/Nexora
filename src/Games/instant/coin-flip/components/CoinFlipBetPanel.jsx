import StakeInput from "../../../shared/components/StakeInput.jsx";
import { money } from "../../../shared/demo-engine.js";
export default function CoinFlipBetPanel({
  stake,
  setStake,
  choice,
  setChoice,
  balance,
  round,
  error,
  flip,
  busy,
}) {
  return (
    <section className="yg-controls" aria-label="Coin Flip controls">
      <p className="yg-eyebrow">MAKE THE CALL</p>
      <h2>Trust your choice.</h2>
      <p className="yg-muted">
        Choose a side. A correct call returns 1.95× your stake, including your
        original stake.
      </p>
      <div className="coin-choices" role="group" aria-label="Choose coin side">
        {["heads", "tails"].map((side) => (
          <button
            key={side}
            aria-pressed={choice === side}
            disabled={busy}
            className={choice === side ? "is-selected" : ""}
            onClick={() => setChoice(side)}
          >
            <span aria-hidden="true">{side === "heads" ? "N" : "✦"}</span>
            {side}
          </button>
        ))}
      </div>
      <StakeInput
        value={stake}
        onChange={setStake}
        disabled={busy}
        balance={balance}
      />
      <button
        className="yg-primary"
        disabled={busy}
        onClick={() => flip(stake, choice)}
      >
        {busy ? "Flipping…" : `Flip coin · ${choice}`}
      </button>
      {error && (
        <p role="alert" className="yg-error">
          {error}
        </p>
      )}
      <div className="yg-result" role="status">
        {round.phase === "finished"
          ? `${round.result === "heads" ? "Heads" : "Tails"} · ${round.won ? `${money(round.payout)} credits returned` : "Stake lost for this demo round"}`
          : busy
            ? "Coin flip in progress…"
            : `Potential payout: ${money((Number(stake) || 0) * 1.95)} credits`}
      </div>
      <div className="yg-mini-rules">
        <span>Chance per side</span>
        <strong>50%</strong>
        <span>Payout multiplier</span>
        <strong>1.95×</strong>
      </div>
    </section>
  );
}
