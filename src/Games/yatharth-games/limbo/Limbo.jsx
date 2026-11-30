import { useState } from "react";
import StakeInput from "../shared/components/StakeInput.jsx";
import GameFrame from "../shared/components/GameFrame.jsx";
import { money } from "../shared/demo-engine.js";
import { useLimbo } from "./hooks/useLimbo.js";
import LimboStage from "./components/LimboStage.jsx";
import "./styles/limbo.css";
export default function Limbo() {
  const [stake, setStake] = useState("100");
  const [target, setTarget] = useState("2.00");
  const game = useLimbo();
  return (
    <GameFrame
      name="Limbo"
      eyebrow="SET YOUR TARGET"
      accent="yg-orange"
      stage={<LimboStage round={game.round} target={target} />}
      history={game.history}
      error={game.error}
      status={
        game.round.phase === "won"
          ? `Won · ${money(game.round.payout)} credits returned`
          : game.round.phase === "lost"
            ? "Result below target. Demo stake lost."
            : game.isActive
              ? "Drawing multiplier…"
              : "Set a target and draw a multiplier."
      }
    >
      <p className="yg-eyebrow">YOUR TARGET</p>
      <h2>Aim for your number.</h2>
      <p className="yg-muted">
        A result at or above your target wins. Your payout is stake × target,
        including stake.
      </p>
      <label className="extra-field">
        Target multiplier
        <input
          aria-label="Target multiplier"
          type="number"
          min="1.01"
          max="100"
          step="0.01"
          value={target}
          disabled={game.isActive}
          onChange={(event) => setTarget(event.target.value)}
        />
      </label>
      <StakeInput
        value={stake}
        onChange={setStake}
        balance={game.balance}
        disabled={game.isActive}
      />
      <button
        className="yg-primary"
        disabled={game.isActive}
        onClick={() => game.play(stake, target)}
      >
        {game.isActive ? "Drawing…" : "Draw multiplier"}
      </button>
      <p className="yg-muted">
        Demo win chance:{" "}
        {Number(target) >= 1.01 && Number(target) <= 100
          ? `${(97 / Number(target)).toFixed(2)}%`
          : "—"}
      </p>
    </GameFrame>
  );
}
