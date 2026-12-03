import { useSoundFeedback } from "../audio/useSoundFeedback.js";
import { useFlightRoom } from "../hooks/useFlightRoom.js";
import ReferenceGameShell from "./game-shell/ReferenceGameShell.jsx";
import DualBetPanel from "./game-shell/DualBetPanel.jsx";
export default function FlightGame({
  gameId,
  name,
  Stage,
  BetPanel = DualBetPanel,
  className,
}) {
  const game = useFlightRoom(gameId);
  useSoundFeedback(
    game.phase,
    game.phase === "flying"
      ? "launch"
      : game.phase === "crashed"
        ? "crash"
        : null,
  );
  useSoundFeedback(
    game.history[0]?.id,
    game.history[0]?.payout > 0 ? "cashout" : null,
  );
  const stageRound = {
    phase: game.phase === "waiting" ? "ready" : game.phase,
    multiplier: game.multiplier,
    payout: 0,
    countdown: game.countdown,
    number: game.number,
  };
  const stage = (
    <div className={`rg-flight-stage ${className}`}>
      <Stage round={stageRound} />
      {game.phase === "waiting" && (
        <div className="rg-takeoff-overlay">
          <span>NEXT ROUND</span>
          <strong>Takeoff in {game.countdown}s</strong>
          <div className="rg-countdown-track">
            <span style={{ width: `${(game.countdown / 4) * 100}%` }} />
          </div>
          <small>Round #{game.number} · Place your demo bets</small>
        </div>
      )}
    </div>
  );
  return (
    <ReferenceGameShell
      name={name}
      gameId={gameId}
      stage={stage}
      controls={game.slots.map((slot, index) => (
        <BetPanel
          key={index}
          index={index}
          config={game.config[index]}
          slot={slot}
          phase={game.phase}
          multiplier={game.multiplier}
          onChange={(patch) => game.updateConfig(index, patch)}
          onBet={() => game.place(index)}
          onCashout={() => game.cashout(index)}
          onCancel={() => game.cancel(index)}
          onStopAuto={() => game.stopAuto(index)}
        />
      ))}
      history={game.history}
      rounds={game.rounds}
      activeBets={game.activeBets}
      flight
    />
  );
}
