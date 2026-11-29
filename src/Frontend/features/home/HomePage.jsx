import { Link } from "react-router-dom";
import { useState } from "react";
import Carousel from "../../components/ui/Carousel.jsx";
import Promotions from "./components/Promotions.jsx";
import EventCard from "./components/EventCard.jsx";
import GameCard from "./components/GameCard.jsx";
import { useHome } from "./hooks/useHome.js";
import { isPreviewData } from "./services/home.api.js";
import "../../styles/pages/home.css";

export default function HomePage() {
  const { data, loading, error, retry } = useHome();
  const [showAll, setShowAll] = useState(false);
  if (loading)
    return (
      <main className="home-page" aria-busy="true">
        <div className="loading-hero" />
        <p role="status">Loading your homepage…</p>
      </main>
    );
  if (error)
    return (
      <main className="home-page">
        <div className="empty-state" role="alert">
          <h1>Unable to load homepage</h1>
          <p>{error}</p>
          <button className="claim-button" onClick={retry}>
            Try again
          </button>
        </div>
      </main>
    );
  return (
    <main className="home-page">
      <Promotions items={data.promotions} />
      <div id="sports" className={showAll ? "events-expanded" : ""}>
        <Carousel
          title="TOP Events"
          icon="♨"
          id="events"
          action={
            <button
              className="all-button"
              aria-pressed={showAll}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show less" : "All"} <span aria-hidden="true">›</span>
            </button>
          }
        >
          {data.events.length ? (
            data.events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p className="empty-state">No events available.</p>
          )}
        </Carousel>
      </div>
      <Carousel title="Nexora games" icon="N" id="home-games">
        {data.games.length ? (
          data.games.map((game) => <GameCard key={game.id} game={game} />)
        ) : (
          <p className="empty-state">Games coming soon.</p>
        )}
      </Carousel>
      <section className="bonus-note" id="bonuses">
        <div>
          <span className="eyebrow">YOUR NEXT REWARD</span>
          <h2>More to look forward to.</h2>
          <p>Explore the latest promotions and bonuses in one place.</p>
        </div>
        <a href="#free-money">Explore bonuses</a>
      </section>
      <footer className="home-footer" id="account">
        <Link className="footer-brand" to="/">
          NEXORA
        </Link>
        <p>
          {isPreviewData
            ? "Layout preview · Sample events and odds · Account links await backend configuration"
            : "Nexora · Discover your favourites"}
        </p>
        <span>18+</span>
      </footer>
    </main>
  );
}
