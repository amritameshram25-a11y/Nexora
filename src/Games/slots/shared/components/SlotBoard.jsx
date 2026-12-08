import SlotSymbol from "./SlotSymbol.jsx";
export default function SlotBoard({ config, frame, spinning, turbo }) {
  const grid = frame?.grid || config.preview;
  const highlighted = new Set(frame?.highlight || []);
  const cols = config.columns || (config.kind === "egypt" ? 7 : 3),
    rows = config.rows || (config.kind === "egypt" ? 7 : 3);
  const Symbol = config.renderSymbol || SlotSymbol;
  const rolling = config.kind === "coins" || config.kind === "money";
  return (
    <div
      className={`slot-reel-frame ${config.kind === "egypt" ? "slot-reel-frame--temple" : "slot-reel-frame--classic"}`}
    >
      <div
        className={`slot-board ${spinning ? "is-spinning" : ""} ${turbo ? "is-turbo" : ""}`}
        style={{ "--columns": cols }}
        role="group"
        aria-label={`${config.name} ${cols} by ${rows} reels`}
      >
        {Array.from({ length: cols }, (_, col) => (
          <div
            className={`slot-reel ${spinning && rolling ? "slot-reel--rolling" : ""}`}
            key={col}
            style={{ "--reel-delay": `${col * 0.065}s`, "--rows": rows }}
          >
            <div className="slot-reel__strip">
              {Array.from(
                {
                  length: rows * (spinning && rolling ? 2 : 1),
                },
                (_, r) => {
                  const row = r % rows,
                    index = col * rows + row,
                    cell = grid[index] || { symbol: "stone" };
                  return (
                    <div
                      className={`slot-cell slot-cell--${cell.symbol} ${highlighted.has(index) && !spinning ? "is-winning" : ""}`}
                      key={`${r}-${cell.symbol}`}
                      aria-hidden={r >= rows ? true : undefined}
                    >
                      <Symbol cell={cell} />
                      {highlighted.has(index) && !spinning && (
                        <span className="slot-cell__spark" />
                      )}
                    </div>
                  );
                },
              )}
            </div>
          </div>
        ))}
      </div>
      {config.kind === "coins" && (
        <div className="slot-payline-markers" aria-hidden="true">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
        </div>
      )}
    </div>
  );
}
