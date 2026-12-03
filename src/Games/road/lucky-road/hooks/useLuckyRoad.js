import { gameSound } from "../../../shared/audio/sound-engine.js";
import { useEffect, useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { roadChances, roadMultiplier } from "../../../shared/game-rules.js";
import { randomUnit } from "../../../shared/demo-engine.js";
export function useLuckyRoad() {
  const engine = useDemoRound("lucky-road");
  const journey = useRef(null);
  const timer = useRef(null);
  const [round, setRound] = useState({
    phase: "ready",
    steps: 0,
    multiplier: 1,
    payout: 0,
  });
  function start(stake, difficulty) {
    if (engine.active.current) return;
    if (!Object.hasOwn(roadChances, difficulty)) {
      engine.setError("Choose a valid difficulty.");
      return;
    }
    if (!engine.begin(stake)) return;
    journey.current = { difficulty, steps: 0, busy: false };
    setRound({ phase: "walking", steps: 0, multiplier: 1, payout: 0 });
  }
  function step() {
    const current = journey.current;
    if (!engine.active.current || !current || current.busy) return;
    current.busy = true;
    gameSound.play("step");
    setRound({
      phase: "crossing",
      steps: current.steps,
      multiplier: roadMultiplier(current.steps, current.difficulty),
      payout: 0,
    });
    timer.current = setTimeout(() => {
      if (!engine.active.current) return;
      current.busy = false;
      if (randomUnit() >= roadChances[current.difficulty]) {
        engine.complete(0, `Stopped at lane ${current.steps + 1}`);
        setRound({
          phase: "lost",
          steps: current.steps,
          multiplier: 0,
          payout: 0,
        });
      } else {
        current.steps++;
        gameSound.play("reveal");
        const multiplier = roadMultiplier(current.steps, current.difficulty);
        if (current.steps === 8) {
          const payout = engine.complete(
            multiplier,
            `8 lanes cleared · ${multiplier.toFixed(2)}×`,
          );
          setRound({ phase: "won", steps: 8, multiplier, payout });
        } else
          setRound({
            phase: "walking",
            steps: current.steps,
            multiplier,
            payout: 0,
          });
      }
    }, 550);
  }
  function cashOut() {
    const current = journey.current;
    if (!engine.active.current || !current || current.busy || !current.steps)
      return;
    const multiplier = roadMultiplier(current.steps, current.difficulty);
    const payout = engine.complete(
      multiplier,
      `${current.steps} lanes · ${multiplier.toFixed(2)}×`,
    );
    setRound({ phase: "won", steps: current.steps, multiplier, payout });
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  return { ...engine, round, start, step, cashOut };
}
