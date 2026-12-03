import { useState } from "react";
import { money } from "../../demo-engine.js";
const preview = [
  { id: "sample-1", player: "Demo A", stake: 10, payout: 0, number: 1 },
  { id: "sample-2", player: "Demo B", stake: 25, payout: 32.5, number: 2 },
  { id: "sample-3", player: "Demo C", stake: 15, payout: 0, number: 3 },
  { id: "sample-4", player: "Demo D", stake: 50, payout: 100, number: 4 },
  { id: "sample-5", player: "Demo E", stake: 20, payout: 26, number: 5 },
  { id: "sample-6", player: "Demo F", stake: 100, payout: 0, number: 6 },
  { id: "sample-7", player: "Demo G", stake: 5, payout: 8, number: 7 },
  { id: "sample-8", player: "Demo H", stake: 30, payout: 90, number: 8 },
];
export default function BetsSidebar({ history, activeBets = [], onHistory }) {
  const [tab, setTab] = useState("all");
  const mine = [
    ...activeBets,
    ...history.map((record) => ({ ...record, player: "You" })),
  ];
  const all = [...mine, ...preview];
  const rows =
    tab === "my"
      ? mine
      : tab === "top"
        ? [...all]
            .filter((row) => row.payout > 0)
            .sort((a, b) => b.payout - a.payout)
        : all;
  return (
    <aside className="rg-bets" aria-label="Bets activity">
      <div
        className="rg-bet-tabs"
        role="group"
        aria-label="Bet activity filter"
      >
        {["all", "my", "top"].map((item) => (
          <button
            key={item}
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
          >
            {item === "all" ? "All" : item === "my" ? "My" : "Top"}
          </button>
        ))}
      </div>
      <div className="rg-bet-total">
        <span>
          {tab === "my" ? "Your bets" : "Displayed bets"}
          <strong>{rows.length}</strong>
        </span>
        <button onClick={onHistory}>◷ Previous bets</button>
      </div>
      <p className="rg-demo-label">
        {tab === "my"
          ? "Your local demo bets"
          : "Includes labelled sample activity · Not live users"}
      </p>
      <div className="rg-bet-columns" aria-hidden="true">
        <span>Player / bet</span>
        <span>×</span>
        <span>Return</span>
      </div>
      <div className="rg-bet-list">
        {rows.length ? (
          rows.map((row) => (
            <article
              key={row.id}
              className={`rg-bet-row ${row.payout > 0 ? "has-return" : ""}`}
            >
              <span
                className={`rg-avatar ${row.player === "You" ? "is-you" : ""}`}
                aria-hidden="true"
              >
                {row.player === "You" ? "Y" : row.player.slice(-1)}
              </span>
              <div className="rg-bet-person">
                <strong>{row.player}</strong>
                <small>
                  {row.player === "You"
                    ? `#${row.number || "queued"}`
                    : "Sample"}
                </small>
              </div>
              <strong className="rg-bet-stake">{money(row.stake)}</strong>
              <span className="rg-bet-factor">
                {row.status === "queued"
                  ? "Next"
                  : row.status === "active"
                    ? "Live"
                    : row.payout > 0
                      ? `${(row.payout / row.stake).toFixed(2)}×`
                      : "—"}
              </span>
              <strong className="rg-bet-return">
                {row.payout > 0 ? money(row.payout) : "—"}
              </strong>
            </article>
          ))
        ) : (
          <div className="rg-list-empty">
            No demo bets yet.
            <br />
            Place a bet to see it here.
          </div>
        )}
      </div>
    </aside>
  );
}
