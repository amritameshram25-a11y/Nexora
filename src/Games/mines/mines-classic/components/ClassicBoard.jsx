export default function ClassicBoard({ round, onReveal }) {
  return (
    <section className="classic-stage">
      <div className="classic-stage__heading">
        <span>NEXORA ORIGINALS</span>
        <h2>
          MINES <b>CLASSIC</b>
        </h2>
        <strong>{round.multiplier.toFixed(2)}×</strong>
      </div>
      <div
        className="classic-grid"
        role="group"
        aria-label="Classic five by five minefield"
      >
        {Array.from({ length: 25 }, (_, i) => {
          const picked = round.picked.includes(i),
            bomb = round.bombs.includes(i);
          const visible =
            picked || round.phase === "lost" || round.phase === "won";
          return (
            <button
              key={i}
              type="button"
              disabled={round.phase !== "playing" || picked}
              className={
                visible
                  ? bomb
                    ? "is-mine"
                    : picked
                      ? "is-gem"
                      : "is-unpicked"
                  : ""
              }
              aria-label={`Tile ${i + 1}${visible && bomb ? ", mine" : picked ? ", gem" : ""}`}
              onClick={() => onReveal(i)}
            >
              {visible && bomb ? "✹" : picked ? "◆" : <span />}
            </button>
          );
        })}
      </div>
      <p>Find gems. Avoid mines. Collect your demo return.</p>
    </section>
  );
}
