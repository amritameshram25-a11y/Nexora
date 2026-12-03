export default function CoinStage({ round }) {
  const flipping = round.phase === "flipping";
  return (
    <div className={`coin-stage ${flipping ? "coin-stage--flipping" : ""}`}>
      <div className="coin-stage-label">
        <span>THE FLIP ZONE</span>
        <span>1.95× PAYOUT</span>
      </div>
      <div className="coin-halo coin-halo--one" />
      <div className="coin-halo coin-halo--two" />
      <div
        className={`coin-object ${!flipping && round.result === "tails" ? "coin-object--tails" : ""}`}
        aria-hidden="true"
      >
        <div className="coin-face coin-face--heads">
          <span>HEADS</span>
          <strong>N</strong>
          <small>NEXORA</small>
        </div>
        <div className="coin-face coin-face--tails">
          <span>TAILS</span>
          <strong>✦</strong>
          <small>NEXORA</small>
        </div>
      </div>
      <div className="coin-shadow" />
      <div className="coin-stage-copy">
        <span>
          {flipping
            ? "IN THE AIR"
            : round.phase === "finished"
              ? round.result.toUpperCase()
              : "TWO SIDES. YOUR CALL."}
        </span>
        <h2>
          {flipping
            ? "Flipping…"
            : round.phase === "finished"
              ? round.won
                ? "You called it!"
                : "The other side."
              : "Pick your side."}
        </h2>
        <p>
          {round.phase === "ready"
            ? "Heads or tails. Make your choice."
            : flipping
              ? "Waiting for the coin to land"
              : round.won
                ? "Your demo payout is in your balance"
                : "No payout for this round"}
        </p>
      </div>
    </div>
  );
}
