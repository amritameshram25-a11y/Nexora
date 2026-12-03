import { useEffect, useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { limboResult, validateTarget } from "../../../shared/game-rules.js";
export function useLimbo() {
  const engine = useDemoRound("limbo");
  const timer = useRef(null);
  const [round, setRound] = useState({ phase: "ready", result: 1, payout: 0 });
  function play(stake, value) {
    if (engine.active.current) return;
    let target;
    try {
      target = validateTarget(value);
    } catch (failure) {
      engine.setError(failure.message);
      return;
    }
    if (!engine.begin(stake)) return;
    setRound({ phase: "rolling", result: 1, payout: 0 });
    timer.current = setTimeout(() => {
      const result = limboResult();
      const won = result >= target;
      const payout = engine.complete(
        won ? target : 0,
        `${result.toFixed(2)}× / target ${target.toFixed(2)}×`,
      );
      setRound({ phase: won ? "won" : "lost", result, payout });
    }, 1000);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  return { ...engine, round, play };
}
