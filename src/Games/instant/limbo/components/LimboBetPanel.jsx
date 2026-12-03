import StakeInput from "../../../shared/components/StakeInput.jsx";
export default function LimboBetPanel({
  stake,
  setStake,
  target,
  setTarget,
  game,
}) {
  return (
    <>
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
    </>
  );
}
