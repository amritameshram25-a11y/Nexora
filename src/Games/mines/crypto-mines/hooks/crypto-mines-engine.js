export const CRYPTO_RISKS = {
  low: {
    up: 13,
    down: 9,
    burn: 3,
    upFactor: 1.28,
    downFactor: 0.86,
    enhanceAt: 9,
  },
  medium: {
    up: 12,
    down: 8,
    burn: 5,
    upFactor: 1.5,
    downFactor: 0.78,
    enhanceAt: 9,
  },
  high: {
    up: 13,
    down: 4,
    burn: 8,
    upFactor: 1.9,
    downFactor: 0.62,
    enhanceAt: 7,
  },
};
export function createCryptoField(risk, random) {
  const config = CRYPTO_RISKS[risk];
  if (!config) throw new Error("Choose a valid risk level.");
  const tiles = [
    ...Array(config.up).fill("up"),
    ...Array(config.down).fill("down"),
    ...Array(config.burn).fill("burn"),
  ];
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return {
    risk,
    tiles,
    picked: [],
    multiplier: 1,
    phase: "playing",
    enhanced: false,
    last: null,
  };
}
export function revealCryptoTile(field, index) {
  if (
    field.phase !== "playing" ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= 25 ||
    field.picked.includes(index)
  )
    return field;
  const type = field.tiles[index],
    config = CRYPTO_RISKS[field.risk];
  const picked = [...field.picked, index];
  if (type === "burn")
    return {
      ...field,
      picked,
      multiplier: 0,
      phase: "lost",
      last: { index, type, factor: 0 },
    };
  const base = type.startsWith("up") ? config.upFactor : config.downFactor;
  const factor = type.endsWith("+")
    ? type.startsWith("up")
      ? base * 1.5
      : base * 0.65
    : base;
  const multiplier = Math.max(
    0.01,
    Math.min(1000, Math.floor(field.multiplier * factor * 100) / 100),
  );
  const tiles = [...field.tiles];
  let enhanced = field.enhanced;
  if (!enhanced && picked.length >= config.enhanceAt) {
    const up = tiles.findIndex((t, i) => t === "up" && !picked.includes(i)),
      down = tiles.findIndex((t, i) => t === "down" && !picked.includes(i));
    if (up >= 0 && down >= 0) {
      tiles[up] = "up+";
      tiles[down] = "down+";
      enhanced = true;
    }
  }
  return {
    ...field,
    tiles,
    picked,
    multiplier,
    enhanced,
    last: { index, type, factor },
    phase: picked.length === 25 - config.burn ? "won" : "playing",
  };
}
