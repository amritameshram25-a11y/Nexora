import { useId } from "react";
import Plane from "./Plane.jsx";
import { flightPoint } from "./flight-path.js";
export default function AviatorStage({ round }) {
  const gradient = useId().replaceAll(":", "");
  const { x, y } = flightPoint(round.multiplier, round.phase);
  const ended = round.phase === "crashed";
  const path = `M76 412 Q${76 + (x - 76) * 0.72} 412 ${x} ${y}`;
  return (
    <section
      className={`aviator-stage ${ended ? "aviator-stage--ended" : ""}`}
      aria-label="Aviator flight stage"
      data-phase={round.phase}
    >
      <div className="aviator-stage__wordmark">
        Aviator<span>NEXORA DEMO</span>
      </div>
      <svg
        className="aviator-sky"
        viewBox="0 0 800 480"
        role="img"
        aria-label={
          ended
            ? "Plane flew away"
            : `Plane climbing at ${round.multiplier.toFixed(2)} times`
        }
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#ef3049" stopOpacity=".45" />
            <stop offset="1" stopColor="#ef3049" stopOpacity=".015" />
          </linearGradient>
        </defs>
        <g className="aviator-grid">
          {[120, 220, 320, 420].map((a) => (
            <path key={a} d={`M40 ${a}H770`} />
          ))}
          {[100, 220, 340, 460, 580, 700].map((a) => (
            <path key={a} d={`M${a} 70V440`} />
          ))}
        </g>
        <path d={`${path} L${x} 432 L76 432Z`} fill={`url(#${gradient})`} />
        <path
          d={path}
          fill="none"
          stroke="#ed3049"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <g
          className="aviator-plane-position"
          transform={`translate(${x} ${y}) rotate(${-Math.min(24, (412 - y) / 10)})`}
          data-plane-x={x.toFixed(1)}
          data-plane-y={y.toFixed(1)}
        >
          <g className={ended ? "aviator-fly-away" : ""}>
            <Plane />
          </g>
        </g>
        <path
          d="M40 440H770"
          stroke="#46515c"
          strokeDasharray="2 15"
          strokeWidth="4"
        />
      </svg>
      <div className="aviator-readout" aria-live="off">
        <small>
          {ended
            ? "FLEW AWAY"
            : round.phase === "ready"
              ? "PREPARING FOR TAKEOFF"
              : "FLIGHT IN PROGRESS"}
        </small>
        <strong>
          {round.multiplier.toFixed(2)}
          <span>×</span>
        </strong>
      </div>
      <p className="aviator-stage__caption">
        Cash out before the plane flies away · Virtual credits
      </p>
    </section>
  );
}
