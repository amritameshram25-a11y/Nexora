import { useState } from "react";
import { money } from "../../demo-engine.js";
import "../../styles/bets-sidebar.css";

const samples = Array.from({ length: 16 }, (_, index) => ({
  id: `sample-${index + 1}`,
  player: ["d***4", "p***0", "r***2", "k***6", "m***3", "s***8"][index % 6],
  stake: 100,
  payout: 0,
  sample: true,
  avatar: index % 6,
}));

function Avatar({ index = 0, you = false }) {
  const palettes = [
    ["#364945", "#e1aa7a", "#293533"],
    ["#443e57", "#c09b80", "#232d45"],
    ["#555f43", "#c1b58d", "#273524"],
    ["#304459", "#b3c5ce", "#182736"],
    ["#634949", "#d4a99b", "#322a36"],
    ["#504969", "#aaa0c7", "#202b46"],
  ];
  const [background, face, shirt] = palettes[index % palettes.length];
  return (
    <span
      className={`rg-player-avatar${you ? " is-you" : ""}`}
      aria-hidden="true"
    >
      {you ? (
        <span>Y</span>
      ) : (
        <svg viewBox="0 0 32 32">
          <rect width="32" height="32" fill={background} />
          <circle cx="16" cy="13" r="7" fill={face} />
          <path d="M4 34v-6c0-7 24-7 24 0v6" fill={shirt} />
          <path d="M9 12c-2-10 17-12 15 1l-4-5-5 3-5-1" fill="#181d23" />
          <path d="M12 14h2m4 0h2" stroke="#23282b" strokeWidth="1.3" />
          <path
            d="M14 18q2 1 4 0"
            fill="none"
            stroke="#634d46"
            strokeWidth="1"
          />
        </svg>
      )}
    </span>
  );
}

export default function BetsSidebar({ history, activeBets = [], onHistory }) {
  const [tab, setTab] = useState("all");
  const mine = [
    ...activeBets,
    ...history.map((record) => ({ ...record, player: "You" })),
  ];
  const all = [...mine, ...samples];
  const rows =
    tab === "my"
      ? history.map((record) => ({ ...record, player: "You" }))
      : tab === "top"
        ? [...mine]
            .filter((row) => row.payout > 0)
            .sort((a, b) => b.payout - a.payout)
        : all;
  const totalReturn = rows.reduce(
    (sum, row) => sum + (Number(row.payout) || 0),
    0,
  );
  return (
    <aside className="rg-bets rg-bets--compact" aria-label="Bets activity">
      <div
        className="rg-activity-tabs"
        role="group"
        aria-label="Bet activity filter"
      >
        {[
          ["all", "All Bets"],
          ["my", "Previous"],
          ["top", "Top"],
        ].map(([key, label]) => (
          <button
            type="button"
            key={key}
            aria-pressed={tab === key}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="rg-activity-summary">
        <div>
          <div className="rg-avatar-stack">
            <Avatar index={0} />
            <Avatar index={2} />
            <Avatar index={3} />
          </div>
          <strong>
            {rows.length}
            <span> Bets</span>
          </strong>
        </div>
        <div>
          <b>{money(totalReturn)}</b>
          <span>Total return · credits</span>
        </div>
      </div>
      <div className="rg-activity-meta">
        <span>
          {tab === "all"
            ? "Demo feed · 16 sample rows"
            : tab === "my"
              ? "Your completed local demo bets"
              : "Your best completed returns"}
        </span>
        <button
          type="button"
          onClick={onHistory}
          aria-label="Open previous bets"
        >
          Previous
        </button>
      </div>
      <div className="rg-activity-columns" aria-hidden="true">
        <span>Player</span>
        <span>Bet</span>
        <span>×</span>
        <span>Return</span>
      </div>
      <div className="rg-activity-list">
        {rows.length ? (
          rows.map((row, index) => (
            <article
              className={`rg-activity-row${row.player === "You" ? " is-own" : ""}`}
              key={row.id}
            >
              <div className="rg-activity-player">
                <Avatar
                  index={row.avatar ?? index}
                  you={row.player === "You"}
                />
                <strong
                  title={
                    row.sample
                      ? "Sample player"
                      : `Your demo bet ${row.number || "pending"}`
                  }
                >
                  {row.player}
                </strong>
              </div>
              <span className="rg-activity-stake">{money(row.stake)}</span>
              <span className="rg-activity-factor">
                {row.status === "queued"
                  ? "Next"
                  : row.status === "active"
                    ? "Live"
                    : row.payout > 0
                      ? `${(row.payout / row.stake).toFixed(2)}×`
                      : ""}
              </span>
              <strong className="rg-activity-return">
                {row.payout > 0 ? money(row.payout) : ""}
              </strong>
            </article>
          ))
        ) : (
          <div className="rg-activity-empty">
            {tab === "top" ? "No completed returns yet." : "No demo bets yet."}
            <small>Play a round to see your activity here.</small>
          </div>
        )}
      </div>
      <footer className="rg-activity-footer">
        <span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m8 1 5 2v4c0 4-5 7-5 7S3 11 3 7V3Z" fill="currentColor" />
            <path
              d="m5 7 2 2 4-4"
              fill="none"
              stroke="#1d1f22"
              strokeWidth="1.5"
            />
          </svg>
          Local demo
        </span>
        <span>NEXORA GAMES</span>
      </footer>
    </aside>
  );
}
