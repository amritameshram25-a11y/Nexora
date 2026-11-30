import { money } from "../demo-engine.js";
export default function GameHistory({ rounds, type }) {
  return (
    <section className="yg-history">
      <header>
        <h2>Your rounds</h2>
        <span>THIS SESSION</span>
      </header>
      {!rounds.length ? (
        <p className="yg-muted">Your completed rounds will appear here.</p>
      ) : (
        <div className="yg-history-scroll">
          <table>
            <thead>
              <tr>
                <th>Round</th>
                <th>
                  {type === "jet"
                    ? "Crash / cash-out"
                    : type === "other"
                      ? "Round result"
                      : "Choice / result"}
                </th>
                <th>Stake</th>
                <th>Payout</th>
              </tr>
            </thead>
            <tbody>
              {rounds.map((round) => (
                <tr key={round.id}>
                  <td>#{round.number}</td>
                  <td>{round.detail}</td>
                  <td>{money(round.stake)}</td>
                  <td
                    className={round.payout > 0 ? "yg-positive" : "yg-negative"}
                  >
                    {money(round.payout)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
