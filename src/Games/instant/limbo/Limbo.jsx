import LimboBetPanel from "./components/LimboBetPanel.jsx";
import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import { money } from "../../shared/demo-engine.js";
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
      gameId="limbo"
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
      <LimboBetPanel
        stake={stake}
        setStake={setStake}
        target={target}
        setTarget={setTarget}
        game={game}
      />
    </GameFrame>
  );
}
