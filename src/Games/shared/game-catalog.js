export const playableGames = [
  { slug: "lucky-jet", name: "Lucky Jet", category: "crash" },
  { slug: "coin-flip", name: "Coin Flip", category: "instant" },
  { slug: "limbo", name: "Limbo", category: "instant" },
  { slug: "crash", name: "Crash", category: "crash" },
  { slug: "lucky-road", name: "Lucky Road", category: "road" },
  { slug: "mines", name: "Mines", category: "mines" },
  { slug: "dice", name: "Dice", category: "instant" },
  { slug: "instant-double", name: "Instant Double", category: "instant" },
  { slug: "crypto-merge", name: "Crypto Merge", category: "puzzle" },
  { slug: "penalty", name: "Penalty", category: "penalty" },
  { slug: "towers-climb", name: "Towers Climb", category: "mines" },
];
export function getGameRoute(game) {
  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const aliases = {
    dicegame: "dice",
    towerclimb: "towersclimb",
    towers: "towersclimb",
  };
  const key = normalize(game.slug || game.name);
  const match = playableGames.find(
    (entry) => normalize(entry.slug) === (aliases[key] || key),
  );
  return match ? `/games/${match.slug}` : null;
}
