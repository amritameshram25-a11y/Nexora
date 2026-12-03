import { FLOOR_COUNT } from "../hooks/useTowersClimb.js";

function TowerGrid({
  roundActive,
  safeRows,
  mineRows,
  hitTile,
  outcome,
  tileCount,
  onSelectTile,
}) {
  const currentFloor = safeRows.length;
  const revealMines = outcome === "lost";

  return (
    <div
      className="tower-grid"
      aria-label={`Ten-floor tower, ${tileCount} tiles per floor`}
    >
      {Array.from({ length: FLOOR_COUNT }, (_, displayIndex) => {
        const floor = FLOOR_COUNT - displayIndex - 1;
        const safeTile = safeRows[floor];
        const isCurrent = roundActive && floor === currentFloor;
        const showFloorMines = revealMines && floor === currentFloor;

        return (
          <div
            className={`tower-grid__row${isCurrent ? " is-current" : ""}${safeTile !== undefined ? " is-cleared" : ""}`}
            key={floor}
          >
            <span className="tower-grid__floor">F{floor + 1}</span>
            <div className="tower-grid__tiles">
              {Array.from({ length: tileCount }, (_, tile) => {
                const isSelectedSafe = safeTile === tile;
                const isMine =
                  showFloorMines && mineRows[floor]?.includes(tile);
                const isHitMine = isMine && hitTile === tile;
                const isRevealedSafe =
                  revealMines &&
                  !isSelectedSafe &&
                  !mineRows[floor]?.includes(tile);
                const isClickable = isCurrent && !isSelectedSafe;
                const className = [
                  "tower-tile",
                  isSelectedSafe ? "is-safe" : "",
                  isRevealedSafe ? "is-revealed-safe" : "",
                  isMine ? "is-mine" : "",
                  isHitMine ? "is-hit-mine" : "",
                  isClickable ? "is-selectable" : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <button
                    className={className}
                    type="button"
                    key={tile}
                    disabled={!isClickable}
                    onClick={() => onSelectTile(floor, tile)}
                    aria-label={
                      isSelectedSafe
                        ? `Floor ${floor + 1}, selected safe tile`
                        : isRevealedSafe
                          ? `Floor ${floor + 1}, revealed safe tile`
                          : isHitMine
                            ? `Floor ${floor + 1}, hit mine`
                            : isMine
                              ? `Floor ${floor + 1}, mine`
                              : `Floor ${floor + 1}, tile ${tile + 1}${isClickable ? ", select" : ""}`
                    }
                  >
                    {isSelectedSafe || isRevealedSafe ? (
                      <svg
                        className="tower-tile__gem"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M3.3 2.5h9.4L15 6l-7 8-7-8 2.3-3.5Z" />
                        <path d="m3.3 2.5 2 3.5L8 14l2.7-8 2-3.5M1 6h14M5.3 6 8 2.5 10.7 6" />
                      </svg>
                    ) : isMine ? (
                      <span aria-hidden="true">{isHitMine ? "🔥" : "✹"}</span>
                    ) : (
                      <span className="tower-tile__shine" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TowerGrid;
