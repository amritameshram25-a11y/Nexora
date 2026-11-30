export const playableGames = [
  { slug: "lucky-jet", name: "Lucky Jet" },
  { slug: "coin-flip", name: "Coin Flip" },
  { slug: "limbo", name: "Limbo" },
  { slug: "crash", name: "Crash" },
  { slug: "lucky-road", name: "Lucky Road" },
  { slug: "mines", name: "Mines" },
];
export function getGameRoute(game) {
  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const match = playableGames.find(
    (entry) => normalize(entry.slug) === normalize(game.slug || game.name),
  );
  return match ? `/games/${match.slug}` : null;
}
