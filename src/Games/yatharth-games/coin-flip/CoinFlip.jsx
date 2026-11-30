import { useState } from "react";
import { useDemoWallet } from "../shared/DemoWalletContext.js";
import { money } from "../shared/demo-engine.js";
import StakeInput from "../shared/components/StakeInput.jsx";
import GameHistory from "../shared/components/GameHistory.jsx";
import { useCoinFlip } from "./hooks/useCoinFlip.js";
import CoinStage from "./components/CoinStage.jsx";
import "./styles/coin-flip.css";

export default function CoinFlip() {
  const [stake, setStake] = useState("100");
  const [choice, setChoice] = useState("heads");
  const { balance } = useDemoWallet();
  const { round, history, error, flip } = useCoinFlip();
  const busy = round.phase === "flipping";
  return (
    <div className="yg-game coin-game">
      <div className="yg-title">
        <div>
          <p className="yg-eyebrow">QUICK GAME</p>
          <h1>
            Coin <span>Flip</span>
          </h1>
        </div>
        <span className="yg-mode">Single-player demo</span>
      </div>
      <div className="yg-play-layout">
        <CoinStage round={round} />
        <section className="yg-controls" aria-label="Coin Flip controls">
          <p className="yg-eyebrow">MAKE THE CALL</p>
          <h2>Trust your choice.</h2>
          <p className="yg-muted">
            Choose a side. A correct call returns 1.95× your stake, including
            your original stake.
          </p>
          <div
            className="coin-choices"
            role="group"
            aria-label="Choose coin side"
          >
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
      </div>
      <GameHistory rounds={history} type="coin" />
    </div>
  );
}
