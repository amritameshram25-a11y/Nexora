import MinesBetPanel from "./components/MinesBetPanel.jsx";
import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import { money } from "../../shared/demo-engine.js";
import { useMines } from "./hooks/useMines.js";
import MinesBoard from "./components/MinesBoard.jsx";
import "./styles/mines.css";
export default function Mines() {
  const [stake, setStake] = useState("100");
  const [count, setCount] = useState(3);
  const game = useMines();
  return (
    <GameFrame
      name="Mines"
      eyebrow="FIND YOUR NEXT GEM"
      accent="yg-teal"
      stage={<MinesBoard round={game.round} onReveal={game.reveal} />}
      gameId="mines"
      history={game.history}
      error={game.error}
      status={
        game.round.phase === "lost"
          ? "Mine hit. Demo stake lost."
          : game.round.phase === "won"
            ? `Collected ${money(game.round.payout)} demo credits`
            : game.isActive
              ? `${game.round.picked.length} safe picks · ${game.round.multiplier.toFixed(2)}×`
              : "Choose your mine count and start."
      }
    >
      <MinesBetPanel
        stake={stake}
        setStake={setStake}
        count={count}
        setCount={setCount}
        game={game}
      />
    </GameFrame>
  );
}
