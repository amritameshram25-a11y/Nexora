import RaceCar from "./RaceCar.jsx";
export default function SpeedCashStage({ game }) {
  return (
    <section
      className={`speed-stage ${game.phase === "racing" ? "is-racing" : ""}`}
      aria-label="Two car race"
    >
      <div className="speed-stage__brand">
        <b>
          SPEED <i>&</i> <span>CASH</span>
        </b>
        <small>NEXORA DEMO</small>
      </div>
      <div className="speed-lanes">
        {game.cars.map((car, index) => (
          <div
            className={`speed-lane speed-lane--${index === 0 ? "blue" : "orange"} ${car.busted ? "is-busted" : ""}`}
            key={index}
          >
            <div className="speed-readout">
              <small>{index === 0 ? "BLUE" : "ORANGE"}</small>
              <strong>×{car.multiplier.toFixed(2)}</strong>
            </div>
            <div
              className="speed-car-position"
              style={{
                transform: `translateY(${-Math.min(85, Math.log(car.multiplier) * 40)}px)`,
              }}
            >
              {car.busted ? (
                <div className="speed-busted">
                  <span>⊗</span>
                  <strong>BUSTED</strong>
                </div>
              ) : (
                <>
                  <RaceCar color={index === 0 ? "blue" : "orange"} />
                  <div className="speed-exhaust" />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      {game.phase === "waiting" && (
        <div className="speed-countdown">
          <small>GET READY · RACE #{game.number}</small>
          <strong>{game.countdown}</strong>
          <span>Place your demo bets before the lights turn green</span>
        </div>
      )}
      {game.phase === "ended" && (
        <div className="speed-winner" role="status">
          {game.winner === "draw"
            ? "Draw · winner stake returned"
            : `${game.winner.toUpperCase()} WINS`}
        </div>
      )}
    </section>
  );
}
