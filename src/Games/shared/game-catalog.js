export const playableGames = [
  { slug: "sweet-bonanza-2500", name: "Sweet Bonanza 2500", category: "slots" },
  { slug: "money-coming-2", name: "Money Coming 2", category: "slots" },
  {
    slug: "mummyland-treasures",
    name: "Mummyland Treasures",
    category: "slots",
  },
  { slug: "777-coins", name: "777 Coins", category: "slots" },
  { slug: "aviator", name: "Aviator", category: "crash" },
  { slug: "speed-cash", name: "Speed & Cash", category: "crash" },
  { slug: "crypto-mines", name: "Crypto Mines", category: "mines" },
  { slug: "mines-classic", name: "Mines Classic", category: "mines" },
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
    avaitor: "aviator",
    speedncash: "speedcash",
    mines1win: "minesclassic",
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
