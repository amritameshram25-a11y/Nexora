import { useState } from "react";
import StakeInput from "../shared/components/StakeInput.jsx";
import GameFrame from "../shared/components/GameFrame.jsx";
import { money } from "../shared/demo-engine.js";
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
      <p className="yg-eyebrow">THE MINEFIELD</p>
      <h2>One more gem?</h2>
      <p className="yg-muted">
        Safe tiles increase your multiplier. Cash out before revealing a mine.
        Payouts include your stake.
      </p>
      <label className="extra-field">
        Number of mines
        <select
          aria-label="Number of mines"
          value={count}
          disabled={game.isActive}
          onChange={(event) => setCount(Number(event.target.value))}
        >
          {[1, 3, 5, 10].map((value) => (
            <option key={value} value={value}>
              {value} mines · {25 - value} gems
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
        <button
          className="yg-primary yg-primary--cashout"
          disabled={!game.round.picked.length}
          onClick={game.cashOut}
        >
          Cash out · {money(Number(stake) * game.round.multiplier)}
        </button>
      ) : (
        <button className="yg-primary" onClick={() => game.start(stake, count)}>
          Start minefield
        </button>
      )}
    </GameFrame>
  );
}
