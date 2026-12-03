import { useState } from "react";

const LIVE_BET_TEMPLATES = [
  { betAmount: 0.09 },
  { betAmount: 0.77 },
  { betAmount: 0.09, multiplier: 5.39 },
  { betAmount: 0.11 },
  { betAmount: 0.28 },
  { betAmount: 14.47 },
  { betAmount: 0.77, multiplier: 2.28 },
  { betAmount: 0.09 },
  { betAmount: 0.28, multiplier: 2.28 },
  { betAmount: 15.23 },
];

function formatTime(timestamp) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(timestamp);
}

function createLiveBets() {
  const now = Date.now();
  return Array.from({ length: 73 }, (_, index) => {
    const sample = LIVE_BET_TEMPLATES[index % LIVE_BET_TEMPLATES.length];
    const multiplier = sample.multiplier ?? null;
    return {
      id: `sample-${index}`,
      name: `DemoPlayer${1042 + index}`,
      time: formatTime(now - (index + 1) * 3000),
      betAmount: sample.betAmount,
      multiplier,
      win: multiplier
        ? Math.round(sample.betAmount * multiplier * 100) / 100
        : null,
    };
  });
}

function createMyBets(history) {
  return history.map((round) => {
    const timestamp = Number(round.id.split("-")[0]);
    const multiplier =
      round.payout > 0 && round.bet > 0 ? round.payout / round.bet : null;
    return {
      id: round.id,
      name: "You",
      time: formatTime(Number.isFinite(timestamp) ? timestamp : Date.now()),
      betAmount: round.bet,
      multiplier,
      win: round.payout > 0 ? round.payout : null,
    };
  });
}

function formatAmount(amount) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function GameHistory({ history }) {
  const [tab, setTab] = useState("live");
  const [limit, setLimit] = useState(10);
  const [liveBets] = useState(createLiveBets);
  const myBets = createMyBets(history);
  const topBets = [...myBets].sort(
    (first, second) => (second.win ?? 0) - (first.win ?? 0),
  );
  const rows = tab === "live" ? liveBets : tab === "top" ? topBets : myBets;

  return (
    <section
      className="tower-bet-history"
      aria-labelledby="tower-bet-history-title"
    >
      <header className="tower-bet-history__header">
        <div className="tower-bet-history__title">
          <h2 id="tower-bet-history-title">Bet history</h2>
          <span>Demo sample</span>
        </div>
        <div
          className="tower-bet-history__tabs"
          role="group"
          aria-label="Bet history view"
        >
          <button
            type="button"
            className={tab === "live" ? "is-active" : ""}
            aria-pressed={tab === "live"}
            aria-label="Live sample bets, 73"
            onClick={() => setTab("live")}
          >
            <span className="tower-bet-history__live-dot" aria-hidden="true" />
            Live <span className="tower-bet-history__live-count">73</span>
          </button>
          <button
            type="button"
            className={tab === "my" ? "is-active" : ""}
            aria-pressed={tab === "my"}
            onClick={() => setTab("my")}
          >
            My
          </button>
          <button
            type="button"
            className={tab === "top" ? "is-active" : ""}
            aria-pressed={tab === "top"}
            onClick={() => setTab("top")}
          >
            Top
          </button>
          <select
            aria-label="Number of history results"
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>
      </header>

      <div className="tower-bet-history__table-wrap" aria-live="polite">
        {rows.length === 0 ? (
          <p className="tower-bet-history__empty">No finished rounds yet.</p>
        ) : (
          <table className="tower-bet-history__table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Time</th>
                <th scope="col">
                  Bet Amount{" "}
                  <span
                    className="tower-bet-history__currency"
                    aria-label="dollars"
                  >
                    $
                  </span>
                </th>
                <th scope="col">Multiplier</th>
                <th scope="col">
                  Win{" "}
                  <span
                    className="tower-bet-history__currency"
                    aria-label="dollars"
                  >
                    $
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.time}</td>
                  <td>
                    <strong>{formatAmount(row.betAmount)}</strong>
                  </td>
                  <td className={row.multiplier ? "" : "is-muted"}>
                    {row.multiplier ? `x ${row.multiplier.toFixed(2)}` : "x --"}
                  </td>
                  <td className={row.win !== null ? "is-win" : "is-muted"}>
                    {row.win !== null ? formatAmount(row.win) : "--"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default GameHistory;
