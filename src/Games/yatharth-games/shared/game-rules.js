import { randomUnit } from "./demo-engine.js";
export function validateTarget(value) {
  const target = Number(value);
  if (
    !Number.isFinite(target) ||
    target < 1.01 ||
    target > 100 ||
    Math.abs(target * 100 - Math.round(target * 100)) > 0.00001
  )
    throw new Error("Target must be 1.01–100.00 with up to 2 decimal places.");
  return target;
}
export function limboResult(unit = randomUnit()) {
  return Math.max(
    1,
    Math.min(1000, Math.floor((0.97 / (1 - unit)) * 100) / 100),
  );
}
export const roadChances = { easy: 0.85, medium: 0.75, hard: 0.65 };
export function roadMultiplier(steps, difficulty) {
  return steps === 0
    ? 1
    : Math.floor((0.97 / roadChances[difficulty] ** steps) * 100) / 100;
}
export function mineMultiplier(picks, count) {
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > 24 ||
    !Number.isInteger(picks) ||
    picks < 0 ||
    picks > 25 - count
  )
    throw new Error("Invalid mine count or picks.");
  let factor = 1;
  for (let index = 0; index < picks; index++)
    factor *= (25 - index) / (25 - count - index);
  return picks === 0 ? 1 : Math.floor(factor * 0.97 * 100) / 100;
}
export function minePositions(count) {
  if (![1, 3, 5, 10].includes(count))
    throw new Error("Choose 1, 3, 5 or 10 mines.");
  const tiles = Array.from({ length: 25 }, (_, index) => index);
  for (let index = 24; index > 0; index--) {
    const other = Math.floor(randomUnit() * (index + 1));
    [tiles[index], tiles[other]] = [tiles[other], tiles[index]];
  }
  return tiles.slice(0, count);
}
