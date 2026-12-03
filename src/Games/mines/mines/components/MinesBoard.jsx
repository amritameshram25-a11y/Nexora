export default function MinesBoard({ round, onReveal }) {
  const playing = round.phase === "playing";
  return (
    <div className="extra-stage mines-stage">
      <div className="extra-stage-top">
        <span>FIND THE GEMS</span>
        <span>{round.multiplier.toFixed(2)}×</span>
      </div>
      <div className="mines-board" role="group" aria-label="25 tile minefield">
        {Array.from({ length: 25 }, (_, index) => {
          const picked = round.picked.includes(index);
          const bomb = round.bombs.includes(index);
          return (
            <button
              key={index}
              className={`mine-tile ${picked ? "is-picked" : ""} ${bomb ? "is-mine" : ""}`}
              disabled={!playing || picked}
              aria-label={`Tile ${index + 1}${picked ? (bomb ? ", mine" : ", safe gem") : ""}`}
              onClick={() => onReveal(index)}
            >
              {bomb ? "✹" : picked ? "◆" : <span aria-hidden="true">◇</span>}
            </button>
          );
        })}
      </div>
      <p>
        {playing
          ? "Choose a tile or cash out after a safe pick."
          : round.phase === "lost"
            ? "Mine hit. Start a new board."
            : round.phase === "won"
              ? "Demo credits collected."
              : "Start a round to reveal the tiles."}
      </p>
    </div>
  );
}
