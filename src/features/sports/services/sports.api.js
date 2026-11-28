import { getHome, isPreviewData } from "../../home/services/home.api.js";
import { sportsFixture } from "../data/sports.fixture.js";
function normalizeEvent(event) {
  if (
    !event ||
    (typeof event.id !== "string" && typeof event.id !== "number") ||
    typeof event.league !== "string" ||
    typeof event.sport !== "string" ||
    !Array.isArray(event.teams) ||
    event.teams.length < 2 ||
    typeof event.teams[0]?.name !== "string" ||
    typeof event.teams[1]?.name !== "string" ||
    (event.odds != null && !Array.isArray(event.odds))
  ) {
    throw new Error("Invalid event returned by the homepage API.");
  }
  const odds = (event.odds || []).map((odd) => {
    if (!odd?.label || odd.value == null) {
      throw new Error("Invalid event odds returned by the homepage API.");
    }
    return { id: odd.label, label: odd.label, value: odd.value };
  });
  return {
    id: event.id,
    league: event.league,
    sport: event.sport.toLowerCase().replaceAll(" ", "-"),
    sportLabel: event.sport,
    live: event.live === true,
    time: event.status || "",
    homeTeam: event.teams[0].name,
    awayTeam: event.teams[1].name,
    homeInitials: event.teams[0].initials || event.teams[0].name.slice(0, 2),
    awayInitials: event.teams[1].initials || event.teams[1].name.slice(0, 2),
    homeScore: event.teams[0].score,
    awayScore: event.teams[1].score,
    market: event.market || "Winner",
    odds,
  };
}
export async function getSportsMatches({ signal } = {}) {
  if (isPreviewData) return sportsFixture.map(normalizeEvent);

  const { events } = await getHome({ signal });
  return events.map(normalizeEvent);
}
