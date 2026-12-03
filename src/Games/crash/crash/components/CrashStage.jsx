export default function CrashStage({ round }) {
  const playing = round.phase === "flying";
  const crashed = round.phase === "crashed";
  const progress = Math.min(1, Math.log(round.multiplier) / Math.log(12));
  const x = 45 + progress * 490;
  const y = 300 - progress * progress * 230;
  return (
    <div
      className={`extra-stage crash-stage ${crashed ? "crash-stage--ended" : ""}`}
    >
      <div className="extra-stage-top">
        <span>MULTIPLIER RUN</span>
        <span>{playing ? "RISING" : "DEMO"}</span>
      </div>
      <div className="crash-readout">
        <span>
          {crashed
            ? "CRASHED"
            : round.phase === "cashed"
              ? "CASHED OUT"
              : playing
                ? "MULTIPLIER"
                : "READY TO RISE"}
        </span>
        <strong>{round.multiplier.toFixed(2)}×</strong>
        <p>
          {playing
            ? "Collect before the multiplier crashes"
            : crashed
              ? "The round ended"
              : round.phase === "cashed"
                ? "Demo credits collected"
                : "Set your stake and start a round"}
        </p>
      </div>
      <svg viewBox="0 0 600 340" className="crash-chart" aria-hidden="true">
        <path d="M40 300H560M40 300V40" stroke="#296b4b" strokeWidth="1" />
        <path
          d={`M45 300 Q${x * 0.6} 300 ${x} ${y}`}
          stroke={crashed ? "#ff7d8e" : "#7bdcad"}
          strokeWidth="4"
          fill="none"
        />
        <circle cx={x} cy={y} r="7" fill={crashed ? "#ff7d8e" : "#b6ebd1"} />
      </svg>
      <div className="crash-glow" aria-hidden="true" />
    </div>
  );
}
