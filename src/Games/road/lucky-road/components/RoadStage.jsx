import { roadMultiplier } from "../../../shared/game-rules.js";
export default function RoadStage({ round, difficulty }) {
  return (
    <div className={`extra-stage road-stage road-stage--${round.phase}`}>
      <div className="extra-stage-top">
        <span>THE LUCKY CROSSING</span>
        <span>{round.steps} / 8 LANES</span>
      </div>
      <div className="road-readout">
        <span>
          {round.phase === "lost"
            ? "ROAD CLOSED"
            : round.phase === "won"
              ? "COLLECTED"
              : round.phase === "crossing"
                ? "CROSSING…"
                : "KEEP GOING?"}
        </span>
        <strong>{round.multiplier.toFixed(2)}×</strong>
      </div>
      <div className="road-scroll">
        <div className="road-lanes">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              className={`road-lane ${index < round.steps ? "is-clear" : ""} ${index === round.steps && round.phase === "lost" ? "is-hit" : ""}`}
              key={index}
            >
              <span>{roadMultiplier(index + 1, difficulty).toFixed(2)}×</span>
              <div className="road-car" aria-hidden="true">
                <i />
                <b />
              </div>
              <small>
                {index < round.steps ? "SAFE" : `LANE ${index + 1}`}
              </small>
            </div>
          ))}
          <div
            className="road-player"
            style={{ left: `${Math.min(round.steps, 7) * 12.5 + 6.25}%` }}
            aria-hidden="true"
          >
            ♟
          </div>
        </div>
      </div>
      <p>
        {round.phase === "ready"
          ? "Start a round, then cross one lane at a time."
          : round.phase === "lost"
            ? "Crossing failed. Demo stake lost."
            : round.phase === "won"
              ? "Your demo payout has been collected."
              : "Cash out or try the next lane."}
      </p>
    </div>
  );
}
