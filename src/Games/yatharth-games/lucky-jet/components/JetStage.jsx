export default function JetStage({ round }) {
  const flying = round.phase === "flying";
  const ended = round.phase === "crashed";
  return (
    <div
      className={`jet-stage ${flying ? "jet-stage--flying" : ""} ${ended ? "jet-stage--crashed" : ""}`}
    >
      <div className="jet-stars" aria-hidden="true" />
      <div className="jet-orbit jet-orbit--one" />
      <div className="jet-orbit jet-orbit--two" />
      <div className="jet-stage-label">
        <span>FLIGHT DECK</span>
        <span>
          {flying ? "IN FLIGHT" : ended ? "ROUND ENDED" : "DEMO MODE"}
        </span>
      </div>
      <div className="jet-readout">
        <span>
          {flying
            ? "MULTIPLIER"
            : ended
              ? "FLEW AWAY"
              : round.phase === "cashed"
                ? "CASHED OUT"
                : "READY FOR TAKEOFF"}
        </span>
        <strong>
          {round.multiplier.toFixed(2)}
          <small>×</small>
        </strong>
        <p>
          {flying
            ? "Cash out before the flight ends"
            : ended
              ? "The demo round has ended"
              : round.phase === "cashed"
                ? "Demo credits added to your balance"
                : "Set your stake and start a flight"}
        </p>
      </div>
      <svg
        className="jet-curve"
        viewBox="0 0 600 340"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="jet-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bb6cff" stopOpacity=".25" />
            <stop offset="1" stopColor="#bb6cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 330 Q330 330 540 80 L600 340 L0 340Z"
          fill="url(#jet-fill)"
        />
        <path
          d="M0 330 Q330 330 540 80"
          stroke="#b47aff"
          strokeWidth="3"
          fill="none"
        />
      </svg>
      <div className="jet-rocket" aria-hidden="true">
        <svg viewBox="0 0 160 160">
          <path d="M38 106 18 137 57 125Z" fill="#ffad54" />
          <path d="M44 111 30 132 58 119Z" fill="#fff0af" />
          <path
            d="M48 95 35 69 78 73 123 30 135 25 132 43 90 91 94 129 65 113Z"
            fill="#d9c7ff"
          />
          <path d="M56 102 124 33 84 106Z" fill="#9861ee" />
          <path d="M96 55 109 43 120 48 106 63Z" fill="#162044" />
          <path d="M48 95 65 113 53 119 39 105Z" fill="#b389fa" />
        </svg>
      </div>
      <div className="jet-axis" aria-hidden="true">
        <span>0s</span>
        <span>4s</span>
        <span>8s</span>
        <span>12s</span>
      </div>
    </div>
  );
}
