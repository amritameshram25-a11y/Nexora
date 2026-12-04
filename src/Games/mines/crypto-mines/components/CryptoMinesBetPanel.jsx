import StakeInput from "../../../shared/components/StakeInput.jsx";
import { CRYPTO_RISKS } from "../hooks/crypto-mines-engine.js";
export default function CryptoMinesBetPanel({
  game,
  stake,
  setStake,
  risk,
  setRisk,
}) {
  const config = CRYPTO_RISKS[risk];
  return (
    <>
      <p className="yg-eyebrow">UP · DOWN · BURN</p>
      <h2>Every cell changes the game.</h2>
      <p className="yg-muted">
        Green raises the multiplier. Red lowers it. A burn ends the round.
      </p>
      <label className="extra-field">
        Risk level
        <select
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
          disabled={game.isActive}
          aria-label="Crypto Mines risk"
        >
          {Object.keys(CRYPTO_RISKS).map((r) => (
            <option key={r} value={r}>
              {r[0].toUpperCase() + r.slice(1)}
            </option>
          ))}
        </select>
      </label>
      <details className="crypto-risk-details">
        <summary>Grid composition & demo rules</summary>
        <p>
          {config.up} up · {config.down} down · {config.burn} burn cells. Up
          pays ×{config.upFactor}; down pays ×{config.downFactor}. One remaining
          up/down pair is enhanced after {config.enhanceAt} picks if both exist.
          Demo cap: 1,000×. These are local demo rules.
        </p>
      </details>
      <StakeInput
        value={stake}
        onChange={setStake}
        balance={game.balance}
        disabled={game.isActive}
      />
      {game.isActive ? (
        <button
          className="yg-primary"
          disabled={!game.round.picked.length}
          onClick={game.cashout}
        >
          Cash out · {(Number(stake) * game.round.multiplier).toFixed(2)}
        </button>
      ) : (
        <button className="yg-primary" onClick={() => game.start(stake, risk)}>
          Start Crypto Mines
        </button>
      )}
      <p className="yg-muted">
        Payout can be below your stake. Each completed round is stored
        separately.
      </p>
    </>
  );
}
