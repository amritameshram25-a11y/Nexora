import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import MinesBetPanel from "../mines/components/MinesBetPanel.jsx";
import { useMines } from "../mines/hooks/useMines.js";
import ClassicBoard from "./components/ClassicBoard.jsx";
import "./styles/mines-classic.css";
export default function MinesClassic() {
  const [stake, setStake] = useState("100"),
    [count, setCount] = useState(3);
  const game = useMines("mines-classic");
  return (
    <GameFrame
      gameId="mines-classic"
      name="Mines Classic"
      history={game.history}
      error={game.error}
      status={
        game.isActive
          ? `${game.round.picked.length} gems · ${game.round.multiplier.toFixed(2)}×`
          : game.round.phase === "lost"
            ? "Mine hit. Demo round ended."
            : "Choose mines and start a classic board."
      }
      stage={<ClassicBoard round={game.round} onReveal={game.reveal} />}
    >
      <MinesBetPanel {...{ stake, setStake, count, setCount, game }} />
    </GameFrame>
  );
}
