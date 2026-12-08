import { SLOT_CAP } from "../../shared/engine/slot-engine.js";
export const MONEY_PAY = {
  banknote: 1,
  ingot: 2,
  clover: 0.8,
  diamond: 3,
  seven: 6,
};
export const MONEY_LINES = [
  [1, 4, 7, 10, 13],
  [0, 3, 6, 9, 12],
  [2, 5, 8, 11, 14],
  [0, 4, 8, 10, 12],
  [2, 4, 6, 10, 14],
  [0, 3, 7, 11, 14],
  [2, 5, 7, 9, 12],
  [1, 3, 6, 9, 13],
  [1, 5, 8, 11, 13],
  [0, 4, 7, 10, 12],
];
const pool = Object.keys(MONEY_PAY);
export function moneyGrid(rng) {
  return Array.from({ length: 15 }, () => {
    const n = rng();
    return n < 0.055
      ? {
          symbol: "coin",
          value: [1, 2, 3, 5, 10][Math.min(4, Math.floor(rng() * 5))],
        }
      : n < 0.09
        ? { symbol: "moneyScatter" }
        : { symbol: pool[Math.min(4, Math.floor(rng() * 5))] };
  });
}
export function evaluateMoney(grid) {
  let factor = 0;
  const cells = new Set();
  for (const line of MONEY_LINES) {
    const symbols = line.map((i) => grid[i].symbol);
    const base = symbols.find((s) => s !== "seven") || "seven";
    if (!MONEY_PAY[base]) continue;
    let count = 0;
    while (count < 5 && (symbols[count] === base || symbols[count] === "seven"))
      count++;
    if (count >= 3) {
      factor += MONEY_PAY[base] * (count === 5 ? 5 : count === 4 ? 2 : 1);
      line.slice(0, count).forEach((i) => cells.add(i));
    }
  }
  return { factor: Math.round(factor * 100) / 100, cells: [...cells] };
}
export function moneyPlan(rng, { bonus = false } = {}) {
  let total = 0,
    triggered = bonus;
  const frames = [];
  function spin(free, index) {
    const grid = moneyGrid(rng),
      result = evaluateMoney(grid);
    const win = result.factor * (free ? 2 : 1);
    total += win;
    frames.push({
      kind: free ? "free" : "spin",
      grid,
      highlight: result.cells,
      win,
      message: free
        ? `VAULT SPIN ${index + 1}/5 · LINE WINS ×2`
        : `${result.cells.length ? "PAYLINE WIN" : "Find 3+ matching symbols from the left"}`,
    });
    const coins = grid.flatMap((c, i) => (c.symbol === "coin" ? [i] : []));
    if (coins.length >= 3) {
      const award =
        coins.reduce((sum, i) => sum + grid[i].value, 0) * (free ? 2 : 1);
      total += award;
      frames.push({
        kind: "collect",
        grid,
        highlight: coins,
        win: award,
        message: `CASH COLLECTION · ${award}× BASE BET`,
      });
    }
    if (!free && grid.filter((c) => c.symbol === "moneyScatter").length >= 3)
      triggered = true;
  }
  if (!bonus) spin(false, 0);
  if (triggered) {
    frames.push({
      kind: "bonus",
      grid: frames.at(-1)?.grid || moneyGrid(rng),
      highlight: [],
      message: "THE VAULT IS OPEN · 5 FREE SPINS",
    });
    for (let i = 0; i < 5; i++) spin(true, i);
  }
  return {
    frames,
    factor: Math.min(SLOT_CAP, Math.round(total * 100) / 100),
    feature: triggered ? "Vault free spins" : "10 paylines",
    capped: total > SLOT_CAP,
  };
}
