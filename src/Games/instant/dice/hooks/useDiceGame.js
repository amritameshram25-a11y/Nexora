import { gameSound } from "../../../shared/audio/sound-engine.js";

import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_TARGET = 50;

function useDiceGame() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState("manual");
  const [history, setHistory] = useState([]);
  const nextRollId = useRef(1);

  const generateNumber = useCallback(() => {
    const nextResult = Math.floor(Math.random() * 100) + 1;

    const roll = {
      id: nextRollId.current,
      target,
      result: nextResult,
    };

    nextRollId.current += 1;
    gameSound.play(nextResult >= target ? "win" : "roll");
    setResult(nextResult);
    setHistory((previous) => [roll, ...previous].slice(0, 20));
  }, [target]);

  const updateTarget = useCallback((value) => {
    const parsedValue = Number(value);

    if (Number.isFinite(parsedValue)) {
      setTarget(Math.min(100, Math.max(1, Math.round(parsedValue))));
      setResult(null);
    }
  }, []);

  const resetGame = useCallback(() => {
    setTarget(DEFAULT_TARGET);
    setResult(null);
    setMode("manual");
    setHistory([]);
    nextRollId.current = 1;
  }, []);

  useEffect(() => {
    if (mode !== "auto") return undefined;

    const intervalId = window.setInterval(generateNumber, 2200);

    return () => window.clearInterval(intervalId);
  }, [generateNumber, mode]);

  return {
    target,
    result,
    history,
    mode,
    setMode,
    updateTarget,
    generateNumber,
    resetGame,
  };
}

export default useDiceGame;
