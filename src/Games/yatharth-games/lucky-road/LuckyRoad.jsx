import { useState } from "react";
import StakeInput from "../shared/components/StakeInput.jsx";
import GameFrame from "../shared/components/GameFrame.jsx";
import { money } from "../shared/demo-engine.js";
import { roadChances } from "../shared/game-rules.js";
import { useLuckyRoad } from "./hooks/useLuckyRoad.js";
import RoadStage from "./components/RoadStage.jsx";
import "./styles/lucky-road.css";
export default function LuckyRoad() {
  const [stake, setStake] = useState("100");
  const [difficulty, setDifficulty] = useState("easy");
  const game = useLuckyRoad();
  const busy = game.round.phase === "crossing";
  return (
    <GameFrame
      name="Lucky Road"
      eyebrow="ONE LANE AT A TIME"
      accent="yg-green"
      stage={<RoadStage round={game.round} difficulty={difficulty} />}
      history={game.history}
      error={game.error}
      status={
        game.round.phase === "lost"
          ? "Crossing failed. Demo stake lost."
          : game.round.phase === "won"
            ? `Collected ${money(game.round.payout)} demo credits`
            : game.isActive
              ? `Lane ${game.round.steps} cleared. Choose your next move.`
              : "Choose a difficulty and start."
      }
    >
      <p className="yg-eyebrow">YOUR NEXT MOVE</p>
      <h2>Take the safe exit?</h2>
      <p className="yg-muted">
        Each safe crossing raises the payout. Stop and collect, or risk the next
        lane. Clearing all 8 lanes collects automatically.
      </p>
      <label className="extra-field">
        Difficulty
        <select
          aria-label="Road difficulty"
          value={difficulty}
          disabled={game.isActive}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          {Object.keys(roadChances).map((level) => (
            <option key={level} value={level}>
              {level} · {Math.round(roadChances[level] * 100)}% per lane
            </option>
          ))}
        </select>
      </label>
      <StakeInput
        value={stake}
        onChange={setStake}
        balance={game.balance}
        disabled={game.isActive}
      />
      {game.isActive ? (
        <>
          <button className="yg-primary" disabled={busy} onClick={game.step}>
            {busy ? "Crossing…" : `Cross lane ${game.round.steps + 1}`}
          </button>
          <button
            className="extra-secondary"
            disabled={busy || !game.round.steps}
            onClick={game.cashOut}
          >
            Collect · {money(Number(stake) * game.round.multiplier)}
          </button>
        </>
      ) : (
        <button
          className="yg-primary"
          onClick={() => game.start(stake, difficulty)}
        >
          Start crossing
        </button>
      )}
    </GameFrame>
  );
}
