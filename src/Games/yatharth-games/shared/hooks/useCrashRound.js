import { useBetHistory } from "./useBetHistory.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../DemoWalletContext.js";
import { sampleCrash } from "../demo-engine.js";

export function useCrashRound(gameId) {
  const { reserve, settle } = useDemoWallet();
  const active = useRef(null);
  const timer = useRef(null);
  const [round, setRound] = useState({
    phase: "ready",
    multiplier: 1,
    payout: 0,
  });
  const [history, setHistory] = useBetHistory(gameId);
  const counter = useRef(history[0]?.number || 0);
  const [error, setError] = useState("");

  const finish = useCallback(
    (flight, payout, cashout = null) => {
      clearInterval(timer.current);
      active.current = null;
      setRound({
        phase: cashout ? "cashed" : "crashed",
        multiplier: cashout || flight.crash,
        payout,
      });
      setHistory((previous) =>
        [
          {
            id: flight.id,
            number: flight.number,
            stake: flight.stake,
            payout,
            detail: cashout
              ? `${cashout.toFixed(2)}× cash-out`
              : `${flight.crash.toFixed(2)}× crashed`,
          },
          ...previous,
        ].slice(0, 50),
      );
    },
    [setHistory],
  );

  const start = (value) => {
    if (active.current) return;
    setError("");
    try {
      const reservation = reserve(value);
      const flight = {
        ...reservation,
        number: ++counter.current,
        crash: sampleCrash(),
        start: performance.now(),
      };
      active.current = flight;
      setRound({ phase: "flying", multiplier: 1, payout: 0 });
      timer.current = setInterval(() => {
        if (active.current !== flight) return;
        const elapsed = Math.max(
          0,
          (performance.now() - flight.start - 450) / 1000,
        );
        const multiplier = Math.floor(Math.exp(elapsed * 0.25) * 100) / 100;
        if (multiplier >= flight.crash && elapsed > 0) {
          finish(flight, settle(flight.id, 0));
        } else setRound({ phase: "flying", multiplier, payout: 0 });
      }, 50);
    } catch (failure) {
      setError(failure.message);
    }
  };

  const cashOut = () => {
    const flight = active.current;
    if (!flight) return;
    const elapsed = Math.max(
      0,
      (performance.now() - flight.start - 450) / 1000,
    );
    const multiplier = Math.floor(Math.exp(elapsed * 0.25) * 100) / 100;
    if (multiplier >= flight.crash && elapsed > 0)
      finish(flight, settle(flight.id, 0));
    else finish(flight, settle(flight.id, multiplier), multiplier);
  };

  useEffect(
    () => () => {
      clearInterval(timer.current);
      if (active.current) {
        settle(active.current.id, 1);
        active.current = null;
      }
    },
    [settle],
  );
  return { round, history, error, start, cashOut };
}
