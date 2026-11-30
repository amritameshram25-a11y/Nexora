export default function LimboStage({ round, target }) {
  return (
    <div className={`extra-stage limbo-stage limbo-stage--${round.phase}`}>
      <div className="extra-stage-top">
        <span>MULTIPLIER DRAW</span>
        <span>DEMO</span>
      </div>
      <div className="limbo-ring" aria-hidden="true" />
      <div className="extra-readout">
        <span>
          {round.phase === "rolling"
            ? "DRAWING RESULT"
            : round.phase === "won"
              ? "TARGET REACHED"
              : round.phase === "lost"
                ? "BELOW TARGET"
                : "HOW HIGH WILL IT GO?"}
        </span>
        <strong>
          {round.phase === "rolling" ? "···" : `${round.result.toFixed(2)}×`}
        </strong>
        <p>
          Target <b>{Number(target || 0).toFixed(2)}×</b>
        </p>
      </div>
      <span className="limbo-mark" aria-hidden="true">
        ∞
      </span>
    </div>
  );
}
