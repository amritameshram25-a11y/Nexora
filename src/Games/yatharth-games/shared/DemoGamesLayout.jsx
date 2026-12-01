import { useCallback, useRef, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { DemoWalletContext } from "./DemoWalletContext.js";
import { cents, validStake } from "./demo-engine.js";
import "./styles/games.css";
import "./styles/bet-panel.css";

export default function DemoGamesLayout() {
  const funds = useRef(10000);
  const pending = useRef(new Map());
  const [balance, setBalance] = useState(10000);
  const [pendingCount, setPendingCount] = useState(0);
  const reserve = useCallback((value) => {
    const stake = validStake(value, funds.current);
    const id = crypto.randomUUID();
    funds.current = cents(funds.current - stake);
    pending.current.set(id, stake);
    setPendingCount(pending.current.size);
    setBalance(funds.current);
    return { id, stake };
  }, []);
  const settle = useCallback((id, multiplier) => {
    if (!pending.current.has(id)) return null;
    const payout = cents(pending.current.get(id) * multiplier);
    pending.current.delete(id);
    setPendingCount(pending.current.size);
    funds.current = cents(funds.current + payout);
    setBalance(funds.current);
    return payout;
  }, []);
  const reset = () => {
    if (pending.current.size) return;
    funds.current = 10000;
    setBalance(10000);
  };
  return (
    <DemoWalletContext.Provider
      value={{ balance, reserve, settle, reset, pendingCount }}
    >
      <main className="yg-shell reference-games-root">
        <div className="rg-site-breadcrumb">
          <Link to="/casino">‹ Back to Casino</Link>
          <span>Yatharth Games · Virtual-credit demo</span>
        </div>
        <Outlet />
        <p className="rg-root-note">
          Local demo only. Wallet resets when you leave. Previous completed bets
          stay saved in this browser.
        </p>
      </main>
    </DemoWalletContext.Provider>
  );
}
