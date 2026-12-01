import StakeInput from "./StakeInput.jsx";
import { money } from "../demo-engine.js";
import "../styles/bet-panel.css";
export default function FlightBetControls({
  name,
  stake,
  setStake,
  balance,
  flying,
  round,
  onStart,
  onCashOut,
}) {
  const amount = Number(stake);
  return (
    <>
      <div className="bet-panel-heading">
        <p className="yg-eyebrow">YOUR BET</p>
        <span className="bet-manual">Manual</span>
      </div>
      <h2>{name === "Crash" ? "Choose your exit." : "Ready for takeoff?"}</h2>
      <p className="yg-muted">
        The multiplier rises until the round ends. Cash out to collect stake ×
        multiplier, including your stake.
      </p>
      <StakeInput
        value={stake}
        onChange={setStake}
        disabled={flying}
        balance={balance}
      />
      <div className="bet-estimate">
        <span>{flying ? "Current return" : "Example return at 2.00×"}</span>
        <strong>
          {money(
            Number.isFinite(amount) && amount > 0
              ? amount * (flying ? round.multiplier : 2)
              : 0,
          )}
        </strong>
        <small>Demo credits · Includes stake</small>
      </div>
      <button
        className={`yg-primary ${flying ? "yg-primary--cashout" : ""}`}
        onClick={flying ? onCashOut : onStart}
      >
        {flying
          ? `Cash out · ${money(amount * round.multiplier)}`
          : name === "Crash"
            ? "Start crash round"
            : "Start flight"}
      </button>
      <div className="yg-mini-rules">
        <span>Stake limits</span>
        <strong>1 – 1,000</strong>
        <span>Demo multiplier limit</span>
        <strong>12.00×</strong>
      </div>
    </>
  );
}
