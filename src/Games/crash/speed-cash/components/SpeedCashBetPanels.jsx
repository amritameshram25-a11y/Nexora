import { useState } from "react";
import StakeInput from "../../../shared/components/StakeInput.jsx";
import { useDemoWallet } from "../../../shared/DemoWalletContext.js";
function CarPanel({ game, index, balance }) {
  const [stake, setStake] = useState("100"),
    [auto, setAuto] = useState(false),
    [target, setTarget] = useState("2.00");
  const ticket = game.slots[index],
    car = game.cars[index],
    waiting = game.phase === "waiting";
  return (
    <section
      className={`speed-bet-panel speed-bet-panel--${index === 0 ? "blue" : "orange"}`}
      aria-label={`${index === 0 ? "Blue" : "Orange"} car bet`}
    >
      <h2>{index === 0 ? "Blue" : "Orange"} car</h2>
      <label className="speed-auto">
        <input
          type="checkbox"
          checked={auto}
          disabled={!!ticket}
          onChange={(e) => setAuto(e.target.checked)}
        />
        Auto cashout{" "}
        <input
          aria-label={`${index === 0 ? "Blue" : "Orange"} auto cashout target`}
          type="number"
          min="1.01"
          max="12"
          step=".01"
          value={target}
          disabled={!auto || !!ticket}
          onChange={(e) => setTarget(e.target.value)}
        />
      </label>
      <StakeInput
        value={stake}
        onChange={setStake}
        disabled={!!ticket}
        balance={balance}
      />
      <button
        className="yg-primary"
        disabled={
          ticket
            ? !waiting && (game.phase !== "racing" || car.busted)
            : !waiting
        }
        onClick={() =>
          ticket
            ? waiting
              ? game.cancel(index)
              : game.cashout(index)
            : game.place(index, stake, auto ? target : "")
        }
      >
        {ticket
          ? waiting
            ? "Cancel bet"
            : car.busted
              ? "Busted"
              : `Cash out ${(ticket.stake * car.multiplier).toFixed(2)}`
          : "Bet"}
      </button>
      <p role="alert">{game.errors[index]}</p>
    </section>
  );
}
export default function SpeedCashBetPanels({ game }) {
  const { balance } = useDemoWallet();
  const [choice, setChoice] = useState("blue"),
    [stake, setStake] = useState("100");
  const ticket = game.slots[2];
  return (
    <>
      <CarPanel game={game} index={0} balance={balance} />
      <CarPanel game={game} index={1} balance={balance} />
      <section className="speed-bet-panel" aria-label="Race winner bet">
        <h2>
          Who is going to win? <small>1.94×</small>
        </h2>
        <div
          className="speed-choice"
          role="group"
          aria-label="Predicted race winner"
        >
          {["blue", "orange"].map((side) => (
            <button
              type="button"
              key={side}
              aria-pressed={choice === side}
              disabled={!!ticket}
              onClick={() => setChoice(side)}
            >
              {side}
            </button>
          ))}
        </div>
        <StakeInput
          value={stake}
          onChange={setStake}
          balance={balance}
          disabled={!!ticket}
        />
        <button
          className="yg-primary"
          disabled={game.phase !== "waiting"}
          onClick={() =>
            ticket ? game.cancel(2) : game.place(2, stake, "", choice)
          }
        >
          {ticket ? "Cancel winner bet" : "Bet on winner"}
        </button>
        <p role="alert">{game.errors[2]}</p>
        <small>
          Last car running wins. Equal crash points return the winner bet. Local
          demo odds.
        </small>
      </section>
    </>
  );
}
