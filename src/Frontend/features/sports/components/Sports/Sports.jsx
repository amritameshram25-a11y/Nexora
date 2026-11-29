
import { useState } from "react";
import SportsCategories from "./SportsCategories";
import LiveMatches from "./LiveMatches";
import UpcomingMatches from "./UpcomingMatches";
import Esports from "./Esports";
import Betslip from "./Betslip";
import { useSportsMatches } from "../../hooks/useSportsMatches";
import "../../../../styles/components/sports.css";

const categories = [
  { id: "all", label: "Top Bets", icon: "⚽" },
  { id: "markets", label: "Markets", icon: "📊" },
  { id: "basketball", label: "NBA", icon: "🏀" },
  { id: "cricket", label: "Cricket", icon: "🏏" },
  { id: "football", label: "Football", icon: "⚽" },
  { id: "tennis", label: "Tennis", icon: "🎾" },
  { id: "volleyball", label: "Volleyball", icon: "🏐" },
  { id: "esports", label: "Esports", icon: "🎮" },
];

const tabs = [
  { id: "top", label: "Top" },
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Upcoming" },
  { id: "top-bets", label: "TOP Bets" },
  { id: "esports", label: "Esports" },
  { id: "bet-history", label: "Bet history" },
];

export default function Sports() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("top");
  const [query, setQuery] = useState("");
  const [bets, setBets] = useState([]);

  const { data = [], loading, error, retry } = useSportsMatches();

  // Separate matches
  const liveMatches = data.filter(
    (match) => match.live && !match.sport.includes("esport")
  );

  const upcomingMatches = data.filter(
    (match) => !match.live && !match.sport.includes("esport")
  );

  const esportsMatches = data.filter(
    (match) => match.sport.includes("esport")
  );

  // Search and category filter
  const filterMatches = (matches) =>
    matches.filter((match) => {
      const categoryMatch =
        activeCategory === "all" || match.sport === activeCategory;

      const searchText =
        `${match.league} ${match.homeTeam} ${match.awayTeam}`.toLowerCase();

      return categoryMatch && searchText.includes(query.toLowerCase());
    });

  // Add bet
  const addBet = (bet) => {
    setBets((oldBets) =>
      oldBets.some((item) => item.id === bet.id)
        ? oldBets
        : [...oldBets, bet]
    );
  };

  // Remove bet
  const removeBet = (id) => {
    setBets((oldBets) => oldBets.filter((bet) => bet.id !== id));
  };

  return (
    <main className="sports">

      {/* Navigation Tabs */}
      <nav className="sports-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`sports-tabs__item${activeTab === tab.id ? " is-active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.id === "top-bets" && (
              <span className="sports-tabs__badge">NEW</span>
            )}
            {tab.label}
          </button>
        ))}

        <div className="sports-search">
          <input
            type="text"
            aria-label="Search matches"
            placeholder="Search matches..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </nav>

      {/* Sports Categories */}
      <SportsCategories
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="sports__layout">
        <div className="sports__content">

          {loading ? (
            <p>Loading matches...</p>
          ) : error ? (
            <div>
              <p>Unable to load matches: {error}</p>
              <button onClick={retry}>Try Again</button>
            </div>
          ) : activeTab === "bet-history" ? (
            <p>Bet history is not available yet.</p>
          ) : (
            <>
              {(activeTab === "top" ||
                activeTab === "live" ||
                activeTab === "top-bets") &&
                activeCategory !== "esports" && (
                  <LiveMatches
                    matches={filterMatches(liveMatches)}
                    onSelectBet={addBet}
                  />
                )}

              {(activeTab === "top" ||
                activeTab === "upcoming" ||
                activeTab === "top-bets") &&
                activeCategory !== "esports" && (
                  <UpcomingMatches
                    matches={filterMatches(upcomingMatches)}
                    onSelectBet={addBet}
                  />
                )}

              {(activeTab === "top" ||
                activeTab === "esports" ||
                activeTab === "top-bets") &&
                (activeCategory === "all" ||
                  activeCategory === "esports") && (
                  <Esports
                    matches={filterMatches(esportsMatches)}
                    onSelectBet={addBet}
                  />
                )}
            </>
          )}
        </div>

        {/* Betslip */}
        <Betslip bets={bets} onRemoveBet={removeBet} />

      </div>
    </main>
  );
}
