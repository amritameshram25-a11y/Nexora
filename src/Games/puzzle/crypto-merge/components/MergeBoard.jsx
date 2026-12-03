const LEVELS = {
  1: { name: "Stellar", color: "#b5d0c3" },
  2: { name: "Tron", color: "#ff526e" },
  3: { name: "USDC", color: "#71d9a7" },
  4: { name: "Tether", color: "#31d39a" },
  5: { name: "Polkadot", color: "#f34eaf" },
  6: { name: "Avalanche", color: "#ff667b" },
  7: { name: "XRP", color: "#a1e6c5" },
  8: { name: "TON", color: "#48d9cb" },
  9: { name: "Solana", color: "#85dfb3" },
};

function CoinIcon({ level }) {
  const icon = {
    1: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m6 15 12-6M7 18l12-6" />
      </>
    ),
    2: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m9 8 6 8m0-8-6 8" />
      </>
    ),
    3: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5c-.7-.7-1.6-1-3-1-1.8 0-3 .8-3 2s1.2 1.8 3 2 3 .8 3 2-1.2 2-3 2c-1.2 0-2.2-.4-3-1" />
      </>
    ),
    4: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M7 8h10M12 8v9m-3-5h6" />
      </>
    ),
    5: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="4" r="1.5" />
        <circle cx="19" cy="9" r="1.5" />
        <circle cx="17" cy="17" r="1.5" />
        <circle cx="7" cy="17" r="1.5" />
        <circle cx="5" cy="9" r="1.5" />
      </>
    ),
    6: (
      <>
        <path d="m12 3 9 16H3L12 3Z" />
        <path d="m12 8-4 8h8l-4-8Z" />
      </>
    ),
    7: (
      <>
        <path d="m4 8 8 4-8 4 2 3 11-6-11-6-2 1Z" />
        <path d="m20 8-8 4 8 4" />
      </>
    ),
    8: (
      <>
        <path d="m12 3 8 5v8l-8 5-8-5V8l8-5Z" />
        <path d="m8 12 4-3 4 3-4 3-4-3Z" />
      </>
    ),
    9: (
      <>
        <path d="M5 7h14M4 12h14M6 17h13" />
        <path d="m17 5 3 2-3 2m-2 1 3 2-3 2m2 1 3 2-3 2" />
      </>
    ),
  }[level];

  return (
    <svg className="merge-cell__icon" viewBox="0 0 24 24" aria-hidden="true">
      {icon}
    </svg>
  );
}

function MergeBoard({ board, over, moves }) {
  return (
    <section
      className={`merge-board${over ? " merge-board--idle" : ""}`}
      role="grid"
      aria-label="Three by three demo risk board"
    >
      {Array.from({ length: 3 }, (_, rowIndex) => (
        <div className="merge-board__row" role="row" key={`row-${rowIndex}`}>
          {board
            .slice(rowIndex * 3, rowIndex * 3 + 3)
            .map((tile, columnIndex) => {
              const level = LEVELS[tile?.level];
              const latest = tile && tile.level === moves && !over;

              return (
                <div
                  className={`merge-cell${tile ? ` merge-cell--${tile.type} merge-cell--level-${tile.level}${latest ? " merge-cell--latest" : ""}` : ""}`}
                  style={level ? { "--tile-color": level.color } : undefined}
                  role="gridcell"
                  aria-label={
                    tile
                      ? `${level?.name ?? "Demo"} ${tile.type === "safe" ? "token" : "hazard"}, level ${tile.level}`
                      : `Unrevealed cell, row ${rowIndex + 1}, column ${columnIndex + 1}`
                  }
                  key={`${rowIndex}-${columnIndex}`}
                >
                  {tile ? (
                    <>
                      <CoinIcon level={tile.level} />
                      <small>{tile.level} lvl</small>
                    </>
                  ) : (
                    <span className="merge-cell__empty" aria-hidden="true">
                      +
                    </span>
                  )}
                </div>
              );
            })}
        </div>
      ))}
    </section>
  );
}

export default MergeBoard;
