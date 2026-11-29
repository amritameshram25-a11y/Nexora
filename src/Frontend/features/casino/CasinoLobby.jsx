import { Link } from "react-router-dom";
import { useState } from "react";
import LobbyBanners from "./components/LobbyBanners.jsx";
import LobbyFilters from "./components/LobbyFilters.jsx";
import LobbyGameSection from "./components/LobbyGameSection.jsx";
import { useCasinoLobby } from "./hooks/useCasinoLobby.js";
import { isCasinoPreview } from "./services/casino.api.js";
import "../../styles/pages/casino.css";

export default function CasinoLobby() {
  const { data, loading, error, retry } = useCasinoLobby();
  const [query, setQuery] = useState("");
  const [provider, setProvider] = useState("all");
  const [category, setCategory] = useState("all");

  if (loading)
    return (
      <main className="casino-lobby" aria-busy="true">
        <div className="lobby-skeleton" />
        <p role="status">Loading casino lobby…</p>
      </main>
    );
  if (error)
    return (
      <main className="casino-lobby">
        <div className="lobby-empty" role="alert">
          <h1>Unable to load lobby</h1>
          <p>{error}</p>
          <button onClick={retry}>Try again</button>
        </div>
      </main>
    );

  const providers = [
    ...new Set(
      data.sections
        .flatMap((section) => section.games.map((game) => game.provider))
        .filter(Boolean),
    ),
  ].sort();
  const sections = data.sections
    .filter((section) => category === "all" || section.id === category)
    .map((section) => ({
      ...section,
      games: section.games.filter(
        (game) =>
          game.name.toLowerCase().includes(query.trim().toLowerCase()) &&
          (provider === "all" || game.provider === provider),
      ),
    }))
    .filter((section) => section.games.length);

  function resetFilters() {
    setQuery("");
    setProvider("all");
    setCategory("all");
  }

  return (
    <main className="casino-lobby">
      <div className="lobby-topline">
        <h1>Casino</h1>
        <span className="lobby-tab">Lobby</span>
      </div>
      <LobbyBanners banners={data.banners} />
      <LobbyFilters
        query={query}
        onQueryChange={setQuery}
        provider={provider}
        onProviderChange={setProvider}
        providers={providers}
        categories={data.sections}
        activeCategory={category}
        onCategoryChange={setCategory}
      />
      <div className="lobby-results" aria-live="polite">
        {(query || provider !== "all") && (
          <p>
            {sections.reduce(
              (total, section) => total + section.games.length,
              0,
            )}{" "}
            games found
          </p>
        )}
      </div>
      {sections.length ? (
        sections.map((section) => (
          <LobbyGameSection key={section.id} section={section} />
        ))
      ) : (
        <div className="lobby-empty">
          <h2>No games found</h2>
          <p>Try another game name or provider.</p>
          <button onClick={resetFilters}>Reset filters</button>
        </div>
      )}
      <footer className="lobby-footer" id="account">
        <Link to="/">NEXORA</Link>
        <p>
          {isCasinoPreview
            ? "Lobby preview · Sample games and artwork · Backend connection pending"
            : "Nexora casino lobby"}
        </p>
        <span>18+</span>
      </footer>
    </main>
  );
}
