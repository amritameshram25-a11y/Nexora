import LuckyRoadBetPanel from "./components/LuckyRoadBetPanel.jsx";
import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import { money } from "../../shared/demo-engine.js";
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
      gameId="lucky-road"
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
      <LuckyRoadBetPanel
        stake={stake}
        setStake={setStake}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        game={game}
        busy={busy}
      />
    </GameFrame>
  );
}
