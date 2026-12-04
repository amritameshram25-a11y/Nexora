export function flightPoint(multiplier, phase) {
  const progress =
    phase === "ready"
      ? 0
      : Math.max(
          0,
          Math.min(1, Math.log(Math.max(1, multiplier)) / Math.log(12)),
        );
  return { x: 76 + progress * 630, y: 412 - progress ** 1.55 * 310, progress };
}
