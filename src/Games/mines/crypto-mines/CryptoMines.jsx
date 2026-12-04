import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import { useCryptoMines } from "./hooks/useCryptoMines.js";
import CryptoMinesBoard from "./components/CryptoMinesBoard.jsx";
import CryptoMinesBetPanel from "./components/CryptoMinesBetPanel.jsx";
import "./styles/crypto-mines.css";
export default function CryptoMines() {
  const game = useCryptoMines();
  const [stake, setStake] = useState("100"),
    [risk, setRisk] = useState("low");
  return (
    <GameFrame
      gameId="crypto-mines"
      name="Crypto Mines"
      history={game.history}
      error={game.error}
      status={`${game.round.picked.length} cells revealed · ${game.round.multiplier.toFixed(2)}×`}
      stage={<CryptoMinesBoard round={game.round} onReveal={game.reveal} />}
    >
      <CryptoMinesBetPanel {...{ game, stake, setStake, risk, setRisk }} />
    </GameFrame>
  );
}
