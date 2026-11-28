export default function Betslip({ bets, onRemoveBet }) {
  return (
    <aside className="betslip">
      <div className="betslip__heading">
        <h2>Betslip</h2>
        <span className="betslip__balance">▣ &nbsp; INR 0.00</span>
      </div>
      {bets.length ? (
        <>
          <div className="betslip__selections">
            {bets.map((bet) => (
              <article className="betslip__selection" key={bet.id}>
                <button
                  type="button"
                  className="betslip__remove"
                  aria-label={`Remove ${bet.selection}`}
                  onClick={() => onRemoveBet(bet.id)}
                >
                  ×
                </button>
                <strong>{bet.match}</strong>
                <span>{bet.selection}</span>
                <b>{bet.odds}</b>
              </article>
            ))}
          </div>
          <label className="betslip__stake">
            Stake
            <input type="number" min="0" placeholder="0.00" />
          </label>
          <button className="betslip__place" type="button" disabled>
            Place bet
          </button>
          <p className="betslip__note">Bet placement is not connected.</p>
        </>
      ) : (
        <div className="betslip__empty">
          <span className="betslip__empty-icon" aria-hidden="true">
            ▰
          </span>
          <strong>
            Select an outcome
            <br />
            to place a bet
          </strong>
        </div>
      )}
      {!bets.length && (
        <div className="betslip__code">
          <input aria-label="Bet code" placeholder="Bet code" />
          <button type="button" disabled>
            View bet
          </button>
        </div>
      )}
    </aside>
  );
}
