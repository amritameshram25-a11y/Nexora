import { useEffect, useRef, useState } from "react";
import { useDemoRound } from "../../../shared/hooks/useDemoRound.js";
import { randomUnit } from "../../../shared/demo-engine.js";
import { gameSound } from "../../../shared/audio/sound-engine.js";
export function useInstantDouble() {
  const engine = useDemoRound("instant-double");
  const [result, setResult] = useState(null);
  const timer = useRef(null);
  function play(stake, choice) {
    if (!engine.begin(stake)) return;
    gameSound.play("roll");
    setResult(null);
    timer.current = setTimeout(() => {
      if (!engine.active.current) return;
      const draw = randomUnit();
      const side = draw < 0.48 ? "red" : draw < 0.96 ? "black" : "zero";
      engine.complete(side === choice ? 2 : 0, `${choice} / ${side} · demo`);
      setResult(side);
    }, 900);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  return { ...engine, play, result };
}
