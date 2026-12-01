import { useId, useState } from "react";
import { cents, money } from "../demo-engine.js";
import { gameHelp } from "../game-help.js";
import "../styles/bet-history.css";

const outcome = (record) =>
  record.payout > record.stake
    ? "Won"
    : record.payout < record.stake
      ? "Lost"
      : "Returned";
const timestamp = (value) =>
  new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

export default function GameHistory({ rounds, gameId }) {
  const id = useId();
  const [tab, setTab] = useState("bets");
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(10);
  const [selected, setSelected] = useState(null);
  const last = rounds[0];
  const shown = rounds.filter(
    (record) => filter === "all" || outcome(record).toLowerCase() === filter,
  );
  const wagered = rounds.reduce((total, record) => total + record.stake, 0);
  const returned = rounds.reduce((total, record) => total + record.payout, 0);
  const tabs = [
    { id: "bets", label: "My bets" },
    { id: "previous", label: "Previous bet" },
    { id: "rules", label: "How to play" },
  ];
  const details = (record) => (
    <div className="bet-details">
      <div>
        <span>Round ID</span>
        <strong className="bet-round-id">{record.id}</strong>
      </div>
      <div>
        <span>Completed at</span>
        <strong>{timestamp(record.placedAt)}</strong>
      </div>
      <div>
        <span>Result</span>
        <strong>{record.detail}</strong>
      </div>
      <div>
        <span>Stake</span>
        <strong>{money(record.stake)}</strong>
      </div>
      <div>
        <span>Payout multiplier</span>
        <strong>{(record.payout / record.stake).toFixed(2)}×</strong>
      </div>
      <div>
        <span>Total return</span>
        <strong>{money(record.payout)}</strong>
      </div>
      <div>
        <span>Net profit / loss</span>
        <strong
          className={
            record.payout >= record.stake ? "yg-positive" : "yg-negative"
          }
        >
          {money(cents(record.payout - record.stake))}
        </strong>
      </div>
      <div>
        <span>Status</span>
        <strong>{outcome(record)}</strong>
      </div>
    </div>
  );
  return (
    <section className="yg-history bet-activity" aria-label="Bet activity">
      <header>
        <h2>Bet activity</h2>
        <span>YOUR LOCAL DEMO HISTORY</span>
      </header>
      <div
        className="bet-history-tabs"
        role="tablist"
        aria-label="Bet history views"
      >
        {tabs.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            id={`${id}-${item.id}`}
            aria-controls={`${id}-panel`}
            aria-selected={tab === item.id}
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={(event) => {
              if (
                ["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
              ) {
                event.preventDefault();
                const next =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? tabs.length - 1
                      : (index +
                          (event.key === "ArrowRight" ? 1 : -1) +
                          tabs.length) %
                        tabs.length;
                setTab(tabs[next].id);
                document.getElementById(`${id}-${tabs[next].id}`)?.focus();
              }
            }}
          >
            {item.label}
            {item.id === "bets" && <span>{rounds.length}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`}>
        {tab === "rules" ? (
          <ol className="bet-rules">
            {(gameHelp[gameId] || ["Use demo credits to try this game."]).map(
              (rule) => (
                <li key={rule}>{rule}</li>
              ),
            )}
            <li>
              Results are local demo simulations. Payouts include stake.
              Unfinished rounds are refunded when you leave.
            </li>
          </ol>
        ) : tab === "previous" ? (
          last ? (
            <>
              <p className="yg-muted">
                Most recent completed bet · Round #{last.number}
              </p>
              {details(last)}
            </>
          ) : (
            <p className="yg-muted">
              No previous bet yet. Complete a demo round to see its details.
            </p>
          )
        ) : (
          <>
            <div className="bet-stats">
              <div>
                <span>Completed</span>
                <strong>{rounds.length}</strong>
              </div>
              <div>
                <span>Total stake</span>
                <strong>{money(wagered)}</strong>
              </div>
              <div>
                <span>Net profit / loss</span>
                <strong
                  className={
                    returned >= wagered ? "yg-positive" : "yg-negative"
                  }
                >
                  {money(cents(returned - wagered))}
                </strong>
              </div>
            </div>
            <label className="bet-filter">
              Show bets
              <select
                aria-label="Filter bet results"
                value={filter}
                onChange={(event) => {
                  setFilter(event.target.value);
                  setLimit(10);
                }}
              >
                <option value="all">All results</option>
                <option value="won">Won</option>
                <option value="lost">Lost</option>
                <option value="returned">Stake returned</option>
              </select>
            </label>
            {!shown.length ? (
              <p className="yg-muted">
                {rounds.length
                  ? "No bets match this filter."
                  : "No completed bets yet. Play a demo round to start your history."}
              </p>
            ) : (
              <>
                <div className="yg-history-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Round / time</th>
                        <th>Result</th>
                        <th>Stake</th>
                        <th>Multiplier</th>
                        <th>Return</th>
                        <th>Net P/L</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shown.slice(0, limit).map((record) => (
                        <tr key={record.id}>
                          <td data-label="Round">
                            <button
                              className="bet-record-button"
                              onClick={() => setSelected(record.id)}
                            >
                              #{record.number}
                            </button>
                            <small>{timestamp(record.placedAt)}</small>
                          </td>
                          <td data-label="Result">
                            <span
                              className={`bet-outcome bet-outcome--${outcome(record).toLowerCase()}`}
                            >
                              {outcome(record)}
                            </span>
                            <small>{record.detail}</small>
                          </td>
                          <td data-label="Stake">{money(record.stake)}</td>
                          <td data-label="Multiplier">
                            {(record.payout / record.stake).toFixed(2)}×
                          </td>
                          <td data-label="Return">{money(record.payout)}</td>
                          <td
                            data-label="Net P/L"
                            className={
                              record.payout >= record.stake
                                ? "yg-positive"
                                : "yg-negative"
                            }
                          >
                            {money(cents(record.payout - record.stake))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {shown.length > limit && (
                  <button
                    className="bet-load-more"
                    onClick={() => setLimit(limit + 10)}
                  >
                    Show 10 more
                  </button>
                )}
              </>
            )}
            {selected && rounds.some((record) => record.id === selected) && (
              <section
                className="bet-expanded"
                aria-label="Selected bet details"
              >
                <header>
                  <h3>Round details</h3>
                  <button onClick={() => setSelected(null)}>
                    Close details
                  </button>
                </header>
                {details(rounds.find((record) => record.id === selected))}
              </section>
            )}
          </>
        )}
        <p className="bet-storage-note">
          Last 50 completed demo bets for this game are saved in this browser.
          Balance resets separately. This is not a live player feed.
        </p>
      </div>
    </section>
  );
}
