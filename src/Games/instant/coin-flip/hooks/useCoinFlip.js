import { gameSound } from "../../../shared/audio/sound-engine.js";
import { useBetHistory } from "../../../shared/hooks/useBetHistory.js";
import { useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../../../shared/DemoWalletContext.js";
import { randomUnit } from "../../../shared/demo-engine.js";

export function useCoinFlip() {
  const { reserve, settle } = useDemoWallet();
  const timer = useRef(null);
  const active = useRef(null);
  const [round, setRound] = useState({
    phase: "ready",
    result: "heads",
    won: false,
    payout: 0,
  });
  const [history, setHistory] = useBetHistory("coin-flip");
  const counter = useRef(history[0]?.number || 0);
  const [error, setError] = useState("");
  const flip = (value, choice) => {
    if (active.current) return;
    setError("");
    try {
      const reservation = reserve(value);
      active.current = reservation;
      gameSound.play("flip");
      setRound({ phase: "flipping", result: "heads", won: false, payout: 0 });
      timer.current = setTimeout(() => {
        if (active.current !== reservation) return;
        const result = randomUnit() < 0.5 ? "heads" : "tails";
        const won = choice === result;
        gameSound.play(won ? "win" : "lose");
        const payout = settle(reservation.id, won ? 1.95 : 0);
        active.current = null;
        setRound({ phase: "finished", result, won, payout });
        const number = ++counter.current;
        setHistory((previous) =>
          [
            {
              ...reservation,
              number,
              payout,
              detail: `${choice} / ${result}`,
            },
            ...previous,
          ].slice(0, 50),
        );
      }, 1800);
    } catch (failure) {
      setError(failure.message);
    }
  };
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      if (active.current) {
        settle(active.current.id, 1);
        active.current = null;
      }
    },
    [settle],
  );
  return { round, history, error, flip };
}
