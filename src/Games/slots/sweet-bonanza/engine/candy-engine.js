import { SLOT_CAP } from "../../shared/engine/slot-engine.js";
export const CANDY_PAY = {
  grapes: 0.2,
  apple: 0.25,
  plum: 0.3,
  orange: 0.4,
  blueCandy: 0.6,
  greenCandy: 0.8,
  heart: 1,
};
const pool = Object.keys(CANDY_PAY);
function cell(rng) {
  return rng() < 0.035
    ? { symbol: "lollipop" }
    : { symbol: pool[Math.min(6, Math.floor(rng() * 7))] };
}
export function candyGrid(rng) {
  return Array.from({ length: 30 }, () => cell(rng));
}
export function evaluateCandy(grid) {
  let factor = 0;
  const cells = [];
  for (const [symbol, pay] of Object.entries(CANDY_PAY)) {
    const matches = grid.flatMap((c, i) => (c.symbol === symbol ? [i] : []));
    if (matches.length >= 8) {
      factor += pay * (matches.length >= 12 ? 5 : matches.length >= 10 ? 2 : 1);
      cells.push(...matches);
    }
  }
  return { factor: Math.round(factor * 100) / 100, cells };
}
export function tumbleCandy(grid, cells, rng) {
  const removed = new Set(cells);
  return Array.from({ length: 6 }, (_, col) => {
    const keep = grid
      .slice(col * 5, col * 5 + 5)
      .filter((_, row) => !removed.has(col * 5 + row));
    return [
      ...Array.from({ length: 5 - keep.length }, () => cell(rng)),
      ...keep,
    ];
  }).flat();
}
export function candyPlan(rng, { bonus = false } = {}) {
  let total = 0,
    triggered = bonus;
  const frames = [];
  function spin(free, index) {
    let grid = candyGrid(rng);
    for (let cascade = 0; cascade < 5; cascade++) {
      const result = evaluateCandy(grid);
      const multiplier = free
        ? [2, 3, 5, 10][Math.min(3, Math.floor(rng() * 4))]
        : 1;
      const win = result.factor * multiplier;
      total += win;
      frames.push({
        kind: cascade ? "cascade" : free ? "free" : "spin",
        grid,
        highlight: result.cells,
        win,
        multiplier,
        message: `${free ? `FREE SPIN ${index + 1} · ` : ""}${result.cells.length ? `SUGAR TUMBLE · ${multiplier}× BOOST` : "Match 8+ symbols anywhere"}`,
      });
      if (!free && grid.filter((c) => c.symbol === "lollipop").length >= 4)
        triggered = true;
      if (!result.cells.length || cascade === 4) break;
      grid = tumbleCandy(grid, result.cells, rng);
    }
  }
  if (!bonus) spin(false, 0);
  if (triggered) {
    frames.push({
      kind: "bonus",
      grid: frames.at(-1)?.grid || candyGrid(rng),
      highlight: [],
      message: "5 FREE SPINS · RANDOM 2–10× WIN BOOST",
    });
    for (let i = 0; i < 5; i++) spin(true, i);
  }
  return {
    frames,
    factor: Math.min(SLOT_CAP, Math.round(total * 100) / 100),
    feature: triggered ? "Candy free spins" : "Sugar tumbles",
    capped: total > SLOT_CAP,
  };
}
