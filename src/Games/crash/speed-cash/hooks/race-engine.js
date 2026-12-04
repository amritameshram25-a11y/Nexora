export const RACE_RATE = 0.23;
export function raceSnapshot(elapsed, crashes) {
  const cars = crashes.map((crash) => ({
    multiplier: Math.min(crash, Math.exp(Math.max(0, elapsed) * RACE_RATE)),
    busted: elapsed >= Math.log(crash) / RACE_RATE,
  }));
  return {
    cars,
    finished: cars.every((c) => c.busted),
    winner:
      crashes[0] === crashes[1]
        ? "draw"
        : crashes[0] > crashes[1]
          ? "blue"
          : "orange",
  };
}
