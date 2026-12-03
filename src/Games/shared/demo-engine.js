export function randomUnit() {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
}
export const money = (amount) =>
  amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
export const cents = (amount) => Math.round(amount * 100) / 100;
export function sampleCrash() {
  return Math.max(
    1,
    Math.min(12, Math.floor((0.97 / (1 - randomUnit())) * 100) / 100),
  );
}
export function validStake(value, balance) {
  const stake = Number(value);
  if (
    !Number.isFinite(stake) ||
    stake < 1 ||
    stake > 1000 ||
    stake > balance ||
    Math.abs(stake * 100 - Math.round(stake * 100)) > 0.00001
  ) {
    throw new Error(
      "Enter 1–1,000 credits, up to your balance, with at most 2 decimals.",
    );
  }
  return stake;
}
