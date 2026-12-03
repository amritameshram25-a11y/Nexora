import StakeInput from "../../../shared/components/StakeInput.jsx";
export default function InstantDoubleBetPanel({
  game,
  stake,
  setStake,
  choice,
  setChoice,
}) {
  return (
    <>
      <h2>Choose your colour</h2>
      <p className="yg-muted">
        Red or black pays 2× including stake. Each has a 48% demo chance; zero
        loses.
      </p>
      <div className="double-choices" role="group" aria-label="Choose colour">
        {["red", "black"].map((side) => (
          <button
            key={side}
            type="button"
            disabled={game.isActive}
            aria-pressed={side === choice}
            onClick={() => setChoice(side)}
          >
            {side}
          </button>
        ))}
      </div>
      <StakeInput
        value={stake}
        onChange={setStake}
        balance={game.balance}
        disabled={game.isActive}
      />
      <button
        className="yg-primary"
        disabled={game.isActive}
        onClick={() => game.play(stake, choice)}
      >
        {game.isActive ? "Drawing…" : "Double"}
      </button>
    </>
  );
}
