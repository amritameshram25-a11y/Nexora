import Carousel from "../../../components/ui/Carousel.jsx";
import LobbyGameCard from "./LobbyGameCard.jsx";

export default function LobbyGameSection({ section }) {
  return (
    <Carousel
      title={section.title}
      icon={section.icon}
      id={`casino-${section.id}`}
    >
      {section.games.map((game) => (
        <LobbyGameCard key={game.id} game={game} />
      ))}
    </Carousel>
  );
}
