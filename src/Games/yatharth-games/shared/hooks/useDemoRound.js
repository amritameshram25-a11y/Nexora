import { useCallback, useEffect, useRef, useState } from "react";
import { useDemoWallet } from "../DemoWalletContext.js";

export function useDemoRound() {
  const { balance, reserve, settle } = useDemoWallet();
  const active = useRef(null);
  const counter = useRef(0);
  const [isActive, setIsActive] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const begin = useCallback(
    (value) => {
      if (active.current) return null;
      setError("");
      try {
        const ticket = reserve(value);
        active.current = ticket;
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
      const record = { ...ticket, number: ++counter.current, payout, detail };
      setHistory((previous) => [record, ...previous].slice(0, 12));
      setIsActive(false);
      return payout;
    },
    [settle],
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
