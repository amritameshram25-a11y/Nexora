import { useState } from "react";
import GameFrame from "../../shared/components/GameFrame.jsx";
import InstantDoubleBetPanel from "./components/InstantDoubleBetPanel.jsx";
import { useInstantDouble } from "./hooks/useInstantDouble.js";
import "./styles/instant-double.css";
export default function InstantDouble() {
  const game = useInstantDouble();
  const [stake, setStake] = useState("100");
  const [choice, setChoice] = useState("red");
  return (
    <GameFrame
      name="Instant Double"
      gameId="instant-double"
      history={game.history}
      error={game.error}
      status={
        game.isActive
          ? "Drawing a colour…"
          : game.result
            ? `Result: ${game.result}`
            : "Choose a colour to begin."
      }
      stage={
        <section
          className={`double-stage ${game.isActive ? "is-drawing" : ""}`}
          aria-label="Instant Double result"
        >
          <div className={`double-disc double-disc--${game.result || "ready"}`}>
            <strong>
              {game.isActive
                ? "…"
                : game.result === choice
                  ? "2×"
                  : game.result
                    ? "0×"
                    : "2×"}
            </strong>
          </div>
          <h2>{game.result ? game.result.toUpperCase() : "INSTANT DOUBLE"}</h2>
          <p>Virtual credits · independent demo draw</p>
        </section>
      }
    >
      <InstantDoubleBetPanel
        {...{ game, stake, setStake, choice, setChoice }}
      />
    </GameFrame>
  );
}
