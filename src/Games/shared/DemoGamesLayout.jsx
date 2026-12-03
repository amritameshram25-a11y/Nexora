import SoundControls from "./audio/SoundControls.jsx";
import { gameSound } from "./audio/sound-engine.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { DemoWalletContext } from "./DemoWalletContext.js";
import { cents, validStake } from "./demo-engine.js";
import "./styles/games.css";
import "./styles/bet-panel.css";

export default function DemoGamesLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const unlock = () => gameSound.unlock();
    const visibility = () => {
      if (document.hidden) gameSound.suspend();
    };
    document.addEventListener("pointerdown", unlock, true);
    document.addEventListener("keydown", unlock, true);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("pointerdown", unlock, true);
      document.removeEventListener("keydown", unlock, true);
      document.removeEventListener("visibilitychange", visibility);
      gameSound.suspend();
    };
  }, []);
  useEffect(() => {
    gameSound.stopAll();
  }, [pathname]);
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
      <main
        className="yg-shell reference-games-root"
        data-game={pathname.split("/").filter(Boolean).at(-1)}
      >
        <div className="rg-site-breadcrumb">
          <Link to="/casino">‹ Back to Casino</Link>
          <span>Nexora Games · Virtual-credit demo</span>
        </div>
        <SoundControls />
        <Outlet key={pathname} />
        <p className="rg-root-note">
          Virtual play only. No deposits or withdrawals. Some demos save
          completed bets on this device.
        </p>
      </main>
    </DemoWalletContext.Provider>
  );
}
