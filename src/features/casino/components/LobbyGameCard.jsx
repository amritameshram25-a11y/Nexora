import Media from "../../../components/ui/Media.jsx";

export default function LobbyGameCard({ game }) {
  return (
    <article
      className="lobby-game"
      style={{ "--tile-color": game.accent || "#166ae7" }}
    >
      <Media src={game.imageUrl} alt={game.name} className="lobby-game-art">
        <span className="lobby-game-provider">{game.provider}</span>
        <h3>{game.name}</h3>
        <span className="lobby-game-symbol" aria-hidden="true">
          {game.symbol || "✦"}
        </span>
        <span className="lobby-game-glow" />
      </Media>
      <div className="lobby-game-caption">
        <strong>{game.name}</strong>
        <span>{game.provider}</span>
      </div>
    </article>
  );
}
