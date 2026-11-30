import { useCallback, useRef, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { playableGames } from "./game-catalog.js";
import { DemoWalletContext } from "./DemoWalletContext.js";
import { cents, money, validStake } from "./demo-engine.js";
import "./styles/games.css";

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
    <DemoWalletContext.Provider value={{ balance, reserve, settle }}>
      <main className="yg-shell">
        <header className="yg-header">
          <div>
            <Link className="yg-back" to="/casino">
              ‹ Back to casino
            </Link>
            <p className="yg-eyebrow">
              Nexora GAMES <span>DEMO</span>
            </p>
          </div>
          <div className="yg-wallet">
            <span>DEMO CREDITS</span>
            <strong>{money(balance)}</strong>
            <button onClick={reset} disabled={pendingCount > 0}>
              Reset credits
            </button>
          </div>
        </header>
        <nav className="yg-nav" aria-label="Yatharth games">
          {playableGames.map((game) => (
            <NavLink key={game.slug} to={`/games/${game.slug}`}>
              {game.name}
            </NavLink>
          ))}
        </nav>
        <Outlet />
        <p className="yg-disclaimer">
          Local demo · Virtual credits only · No real-money bets or payouts.
          Balance resets on refresh. Leaving an unfinished round refunds its
          stake.
        </p>
      </main>
    </DemoWalletContext.Provider>
  );
}
