import { Link } from "react-router-dom";
import Media from "../../../components/ui/Media.jsx";

export default function GameCard({ game }) {
  const slug = game.name.toLowerCase().replaceAll(" ", "");
  const route =
    slug === "luckyjet"
      ? "/games/lucky-jet"
      : slug === "coinflip"
        ? "/games/coin-flip"
        : null;
  const Wrapper = route ? Link : "div";
  return (
    <article
      className="game-card"
      style={{ "--game-accent": game.accent || "#007bff" }}
    >
      <Wrapper
        {...(route
          ? { to: route, "aria-label": `Play ${game.name} demo` }
          : {})}
        className="game-open-link"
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
      </Wrapper>
    </article>
  );
}
