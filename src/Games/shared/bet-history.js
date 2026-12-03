export const HISTORY_LIMIT = 50;
export function cleanHistory(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        Number.isInteger(item.number) &&
        item.number > 0 &&
        typeof item.detail === "string" &&
        Number.isFinite(item.stake) &&
        item.stake > 0 &&
        Number.isFinite(item.payout) &&
        item.payout >= 0 &&
        Number.isFinite(item.placedAt),
    )
    .slice(0, HISTORY_LIMIT);
}
export function loadHistory(gameId) {
  try {
    return cleanHistory(
      JSON.parse(localStorage.getItem(`nexora.demo.bets.v1.${gameId}`) || "[]"),
    );
  } catch {
    return [];
  }
}
export function saveHistory(gameId, records) {
  try {
    localStorage.setItem(
      `nexora.demo.bets.v1.${gameId}`,
      JSON.stringify(records),
    );
  } catch {
    /* Gameplay remains available when browser storage is disabled. */
  }
}
