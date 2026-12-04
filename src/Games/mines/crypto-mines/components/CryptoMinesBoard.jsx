function TileIcon({ type }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {type === "burn" ? (
        <>
          <circle cx="12" cy="13" r="6" />
          <path d="m15 8 3-3m-1-2 4 4M6 4l2 3M3 13h3m12 0h3M7 20l2-2m6 0 2 2" />
        </>
      ) : type.startsWith("up") ? (
        <path d="M5 17 18 5M8 5h10v10" />
      ) : (
        <path d="m5 7 13 12M8 19h10V9" />
      )}
    </svg>
  );
}
export default function CryptoMinesBoard({ round, onReveal }) {
  const ended = round.phase === "lost" || round.phase === "won";
  return (
    <section className="crypto-mines-stage">
      <header>
        <span>CRYPTO MINES</span>
        <div>
          <small>Step {round.picked.length}</small>
          <strong>{round.multiplier.toFixed(2)}×</strong>
        </div>
      </header>
      <div className="crypto-mines-legend">
        <span>↗ Up</span>
        <span>↘ Down</span>
        <span>✹ Burn</span>
      </div>
      <div
        className="crypto-mines-grid"
        role="group"
        aria-label="Crypto Mines board"
      >
        {round.tiles.map((tile, i) => {
          const visible = ended || round.picked.includes(i),
            type = visible ? tile : null;
          return (
            <button
              type="button"
              key={i}
              className={
                type
                  ? `is-${type.replace("+", "-enhanced")} ${!round.picked.includes(i) ? "is-unpicked" : ""}`
                  : ""
              }
              disabled={round.phase !== "playing" || round.picked.includes(i)}
              aria-label={`Crypto cell ${i + 1}${type ? ", " + type : ""}`}
              onClick={() => onReveal(i)}
            >
              {type ? <TileIcon type={type} /> : "+"}
              {type?.endsWith("+") && <small>BOOST</small>}
            </button>
          );
        })}
      </div>
      <p role="status">
        {round.phase === "lost"
          ? "BURN · Round ended"
          : round.phase === "won"
            ? "Demo return collected"
            : round.last
              ? `${round.last.type.startsWith("up") ? "Multiplier increased" : "Multiplier decreased"} · ${round.last.factor.toFixed(2)}× cell`
              : "Reveal a cell after placing a demo bet."}
      </p>
    </section>
  );
}
