import Media from "../../../components/ui/Media.jsx";

export default function GameCard({ game }) {
  return (
    <article
      className="game-card"
      style={{ "--game-accent": game.accent || "#007bff" }}
    >
      <Media src={game.imageUrl} alt={game.name} className="game-art">
        <span className="game-provider">{game.provider}</span>
        <h3>{game.name}</h3>
        <span className="game-symbol" aria-hidden="true">
          {game.symbol || "✦"}
        </span>
      </Media>
      <div className="game-caption">
        <strong>{game.name}</strong>
        <span>{game.provider}</span>
      </div>
    </article>
  );
}
