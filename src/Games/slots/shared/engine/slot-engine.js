export const SLOT_CAP = 2500;
export const COIN_LINES = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
export const COIN_PAY = {
  seven: 12,
  bell: 5,
  bar: 3,
  ruby: 2,
  emerald: 1.5,
  sapphire: 1,
};
export const EGYPT_PAY = {
  ruby: 0.28,
  emerald: 0.22,
  sapphire: 0.18,
  amethyst: 0.14,
  ankh: 0.1,
  eye: 0.08,
  wave: 0.06,
  vase: 0.04,
};
const EGYPT_POOL = [
  "ruby",
  "emerald",
  "sapphire",
  "amethyst",
  "ankh",
  "eye",
  "wave",
  "vase",
];
const COIN_POOL = ["seven", "bell", "bar", "ruby", "emerald", "sapphire"];
function pick(pool, rng) {
  return pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))];
}
function value(rng) {
  return pick([1, 1, 2, 2, 3, 5, 10, 25], rng);
}
function bonusCoin(rng) {
  const n = rng();
  return n < 0.025
    ? { symbol: "coin", value: 150, jackpot: "MAJOR" }
    : n < 0.065
      ? { symbol: "coin", value: 50, jackpot: "MINOR" }
      : n < 0.13
        ? { symbol: "coin", value: 25, jackpot: "MINI" }
        : { symbol: "coin", value: value(rng) };
}
export function makeCoinGrid(rng) {
  return Array.from({ length: 9 }, () => {
    const n = rng();
    return n < 0.1
      ? { symbol: "coin", value: value(rng) }
      : n < 0.135
        ? { symbol: "collect" }
        : { symbol: pick(COIN_POOL, rng) };
  });
}
export function evaluateCoinLines(grid) {
  let factor = 0;
  const cells = new Set(),
    wins = [];
  for (const [lineIndex, line] of COIN_LINES.entries()) {
    const symbols = line.map((i) => grid[i].symbol);
    const base = symbols.find((s) => s !== "seven") || "seven";
    if (COIN_PAY[base] && symbols.every((s) => s === base || s === "seven")) {
      const amount = COIN_PAY[base];
      factor += amount;
      line.forEach((i) => cells.add(i));
      wins.push({ line: lineIndex + 1, factor: amount });
    }
  }
  return { factor, cells: [...cells], wins };
}
export function coinPlan(rng) {
  const grid = makeCoinGrid(rng);
  const evaluated = evaluateCoinLines(grid);
  const frames = [
    {
      kind: "spin",
      grid,
      highlight: evaluated.cells,
      win: evaluated.factor,
      message: evaluated.factor
        ? `${evaluated.wins.length} winning lines`
        : "No line win",
    },
  ];
  let total = evaluated.factor;
  const coins = grid
    .map((cell, i) => (cell.symbol === "coin" ? i : -1))
    .filter((i) => i >= 0);
  if (coins.length >= 2 && grid.some((c) => c.symbol === "collect")) {
    let held = grid.map((c) => (c.symbol === "coin" ? { ...c } : null)),
      remaining = 3;
    frames.push({
      kind: "bonus",
      grid: held.map((c) => c || { symbol: "empty" }),
      highlight: [],
      message: "HOLD & COLLECT · 3 respins",
      remaining,
    });
    for (
      let turn = 0;
      turn < 12 && remaining > 0 && held.some((c) => !c);
      turn++
    ) {
      let landed = false;
      held = held.map((c) => {
        if (c) return c;
        if (rng() < 0.12) {
          landed = true;
          return bonusCoin(rng);
        }
        return null;
      });
      remaining = landed ? 3 : remaining - 1;
      frames.push({
        kind: "hold",
        grid: held.map((c) => c || { symbol: "empty" }),
        highlight: [],
        remaining,
        message: landed
          ? "New coin · Respins reset"
          : `${remaining} respins left`,
      });
    }
    const sum = held.reduce((a, c) => a + (c?.value || 0), 0),
      full = held.every(Boolean);
    total += sum + (full ? 2000 : 0);
    frames.push({
      kind: "collect",
      grid: held.map((c) => c || { symbol: "empty" }),
      highlight: held.flatMap((c, i) => (c ? [i] : [])),
      message: full ? "GRAND · FULL GRID" : `COLLECT ${sum}×`,
      win: sum + (full ? 2000 : 0),
    });
  }
  return {
    frames,
    factor: Math.min(SLOT_CAP, total),
    feature: frames.length > 1 ? "Hold & Collect" : "5 paylines",
    capped: total > SLOT_CAP,
  };
}
function egyptCell(rng, boost) {
  const n = rng();
  return n < (boost ? 0.055 : 0.035)
    ? { symbol: "scarab" }
    : n < 0.1
      ? { symbol: "coin", value: value(rng) }
      : { symbol: pick(EGYPT_POOL, rng) };
}
export function makeEgyptGrid(rng, active, boost = false) {
  return Array.from({ length: 49 }, (_, i) =>
    active.has(i) ? egyptCell(rng, boost) : { symbol: "stone" },
  );
}
export function evaluateEgyptWays(grid) {
  let factor = 0;
  const winning = new Set();
  for (const [symbol, base] of Object.entries(EGYPT_PAY)) {
    let length = 0,
      ways = 1,
      indices = [];
    for (let col = 0; col < 7; col++) {
      const matches = Array.from(
        { length: 7 },
        (_, row) => col * 7 + row,
      ).filter((i) => grid[i].symbol === symbol);
      if (!matches.length) break;
      length++;
      ways *= matches.length;
      indices.push(...matches);
    }
    if (length >= 3) {
      factor +=
        base *
        ways *
        (length === 3
          ? 1
          : length === 4
            ? 2
            : length === 5
              ? 4
              : length === 6
                ? 8
                : 16);
      indices.forEach((i) => winning.add(i));
    }
  }
  return { factor: Math.round(factor * 100) / 100, cells: [...winning] };
}
export function cascadeEgypt(grid, active, cells, rng, boost = false) {
  const nextActive = new Set(active),
    destroyed = new Set(cells);
  for (const index of cells) {
    const row = index % 7;
    for (const delta of [-1, 1])
      if (row + delta >= 0 && row + delta < 7) nextActive.add(index + delta);
  }
  const next = Array.from({ length: 49 }, () => ({ symbol: "stone" }));
  for (let col = 0; col < 7; col++) {
    const positions = Array.from(
      { length: 7 },
      (_, row) => col * 7 + row,
    ).filter((i) => nextActive.has(i));
    const retained = positions
      .filter((i) => active.has(i) && !destroyed.has(i))
      .map((i) => grid[i]);
    const fresh = Array.from(
      { length: positions.length - retained.length },
      () => egyptCell(rng, boost),
    );
    const column = [...fresh, ...retained];
    positions.forEach((p, i) => (next[p] = column[i]));
  }
  return { grid: next, active: nextActive };
}
export function egyptPlan(rng, { bonus = false, boost = false } = {}) {
  let active = new Set(
    Array.from({ length: 49 }, (_, i) => i).filter(
      (i) => bonus || (i % 7 >= 2 && i % 7 <= 4),
    ),
  );
  let total = 0;
  const frames = [];
  let free = bonus ? 5 : 0;
  const spins = bonus ? 5 : 1;
  function cycle(isFree, index) {
    let grid = makeEgyptGrid(rng, active, boost);
    let addedFree = false;
    for (let cascade = 0; cascade < 5; cascade++) {
      const result = evaluateEgyptWays(grid);
      const win = result.factor * (isFree ? 2 : 1);
      total += win;
      frames.push({
        kind: cascade ? "cascade" : isFree ? "free" : "spin",
        grid,
        highlight: result.cells,
        win,
        active: [...active],
        message: `${isFree ? `FREE SPIN ${index + 1} · ` : ""}${result.cells.length ? `CASCADE ${cascade + 1} · ${win.toFixed(2)}×` : "Find treasure in adjacent columns"}`,
      });
      if (
        !isFree &&
        !addedFree &&
        grid.filter((c) => c.symbol === "scarab").length >= 3
      ) {
        free = 5;
        addedFree = true;
      }
      if (!result.cells.length) break;
      const next = cascadeEgypt(grid, active, result.cells, rng, boost);
      grid = next.grid;
      active = next.active;
    }
    const coins = grid.filter((c) => c.symbol === "coin");
    if (coins.length >= 4) {
      const win = coins.reduce((a, c) => a + c.value, 0) * (isFree ? 2 : 1);
      total += win;
      frames.push({
        kind: "collect",
        grid,
        highlight: grid.flatMap((c, i) => (c.symbol === "coin" ? [i] : [])),
        win,
        active: [...active],
        message: `TREASURE COINS · ${win.toFixed(2)}×`,
      });
    }
  }
  for (let i = 0; i < spins; i++) cycle(bonus, i);
  if (!bonus && free) {
    frames.push({
      kind: "bonus",
      grid: frames.at(-1).grid,
      highlight: [],
      message: "5 FREE SPINS · WINS ×2",
    });
    for (let i = 0; i < 5; i++) cycle(true, i);
  }
  return {
    frames,
    factor: Math.min(SLOT_CAP, Math.round(total * 100) / 100),
    feature: free ? "Free spins" : "Cascade",
    capped: total > SLOT_CAP,
  };
}
