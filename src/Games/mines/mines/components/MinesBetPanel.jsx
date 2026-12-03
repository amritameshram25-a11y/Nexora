import StakeInput from "../../../shared/components/StakeInput.jsx";
import { money } from "../../../shared/demo-engine.js";
export default function MinesBetPanel({
  stake,
  setStake,
  count,
  setCount,
  game,
}) {
  return (
    <>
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
    </>
  );
}
