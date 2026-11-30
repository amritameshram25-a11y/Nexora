import { useState } from "react";
import { useDemoWallet } from "../shared/DemoWalletContext.js";
import { money } from "../shared/demo-engine.js";
import StakeInput from "../shared/components/StakeInput.jsx";
import GameHistory from "../shared/components/GameHistory.jsx";
import { useLuckyJet } from "./hooks/useLuckyJet.js";
import JetStage from "./components/JetStage.jsx";
import "./styles/lucky-jet.css";

export default function LuckyJet() {
  const [stake, setStake] = useState("100");
  const { balance } = useDemoWallet();
  const { round, history, error, start, cashOut } = useLuckyJet();
  const flying = round.phase === "flying";
  return (
    <div className="yg-game jet-game">
      <div className="yg-title">
        <div>
          <p className="yg-eyebrow">CRASH GAME</p>
          <h1>
            Lucky <span>Jet</span>
          </h1>
        </div>
        <span className="yg-mode">Single-player demo</span>
      </div>
      <div className="yg-recent" aria-label="Recent flight multipliers">
        {history.length ? (
          history.slice(0, 8).map((item) => (
            <span key={item.id} className={item.payout > 0 ? "is-win" : ""}>
              {item.detail}
            </span>
          ))
        ) : (
          <span>Start your first flight</span>
        )}
      </div>
      <div className="yg-play-layout">
        <JetStage round={round} />
        <section className="yg-controls" aria-label="Lucky Jet controls">
          <p className="yg-eyebrow">YOUR FLIGHT</p>
          <h2>Ready to go higher?</h2>
          <p className="yg-muted">
            The multiplier rises until the flight ends. Cash out in time to
            receive your stake × multiplier.
          </p>
          <StakeInput
            value={stake}
            onChange={setStake}
            disabled={flying}
            balance={balance}
          />
          <button
            className={`yg-primary ${flying ? "yg-primary--cashout" : ""}`}
            onClick={flying ? cashOut : () => start(stake)}
          >
            {flying
              ? `Cash out · ${money(Number(stake) * round.multiplier)}`
              : "Start flight"}
          </button>
          {error && (
            <p role="alert" className="yg-error">
              {error}
            </p>
          )}
          <div className="yg-result" role="status">
            {round.phase === "cashed"
              ? `Cashed out: ${money(round.payout)} credits`
              : round.phase === "crashed"
                ? "Flight ended. Stake lost for this demo round."
                : flying
                  ? "Flight in progress…"
                  : "Choose a stake to begin."}
          </div>
          <div className="yg-mini-rules">
            <span>Stake limits</span>
            <strong>1 – 1,000</strong>
            <span>Currency</span>
            <strong>Demo credits</strong>
          </div>
        </section>
      </div>
      <GameHistory rounds={history} type="jet" />
    </div>
  );
}
