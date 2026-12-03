import { gameSound } from "../audio/sound-engine.js";
import { useBetHistory } from "./useBetHistory.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../DemoWalletContext.js";

export function useDemoRound(gameId) {
  const { balance, reserve, settle } = useDemoWallet();
  const active = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [history, setHistory] = useBetHistory(gameId);
  const counter = useRef(history[0]?.number || 0);
  const [error, setError] = useState("");
  const begin = useCallback(
    (value) => {
      if (active.current) return null;
      setError("");
      try {
        const ticket = reserve(value);
        active.current = ticket;
        gameSound.play("bet");
        setIsActive(true);
        return ticket;
      } catch (failure) {
        setError(failure.message);
        return null;
      }
    },
    [reserve],
  );
  const complete = useCallback(
    (multiplier, detail) => {
      const ticket = active.current;
      if (!ticket) return null;
      active.current = null;
      const payout = settle(ticket.id, multiplier);
      gameSound.play(multiplier > 0 ? "cashout" : "lose");
      const record = { ...ticket, number: ++counter.current, payout, detail };
      setHistory((previous) => [record, ...previous].slice(0, 50));
      setIsActive(false);
      return payout;
    },
    [settle, setHistory],
  );
  useEffect(
    () => () => {
      if (active.current) {
        settle(active.current.id, 1);
        active.current = null;
      }
    },
    [settle],
  );
  return {
    balance,
    active,
    isActive,
    begin,
    complete,
    history,
    error,
    setError,
  };
}
