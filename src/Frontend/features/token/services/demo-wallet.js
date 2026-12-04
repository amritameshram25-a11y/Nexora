export const TOKEN_QUOTE = 0.03687274;
export const ATOMS = 1_000_000;
export const WALLET_KEY = "nexora.token.demo.v1";
export function initialWallet() {
  return { version: 1, nex: 2500 * ATOMS, usdt: 100 * ATOMS, transactions: [] };
}
export function parseAmount(value) {
  const text = String(value).trim();
  if (!/^\d+(?:\.\d{1,6})?$/.test(text))
    throw new Error("Enter a positive amount with at most 6 decimals.");
  const amount = Math.round(Number(text) * ATOMS);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 100000 * ATOMS)
    throw new Error(
      "Amount must be greater than zero and no more than 100,000.",
    );
  return amount;
}
export function validateWallet(value) {
  return (
    value?.version === 1 &&
    [value.nex, value.usdt].every(
      (v) => Number.isSafeInteger(v) && v >= 0 && v <= 9e12,
    ) &&
    Array.isArray(value.transactions) &&
    value.transactions.length <= 50 &&
    value.transactions.every(
      (t) =>
        typeof t.id === "string" &&
        typeof t.type === "string" &&
        Number.isSafeInteger(t.amount) &&
        Number.isFinite(t.time),
    )
  );
}
export function loadWallet(storage) {
  try {
    const value = JSON.parse(storage.getItem(WALLET_KEY) || "null");
    return validateWallet(value) ? value : initialWallet();
  } catch {
    return initialWallet();
  }
}
export function applyWalletAction(state, action, { id, time }) {
  if (!validateWallet(state))
    throw new Error("Invalid demo wallet. Reset the preview to continue.");
  if (state.transactions.some((t) => t.id === id)) return state;
  const amount = parseAmount(action.amount);
  let nex = state.nex,
    usdt = state.usdt;
  let received = 0;
  const type = action.type;
  if (type === "deposit") {
    nex += amount;
  } else if (type === "withdraw") {
    if (
      !String(action.recipient || "")
        .trim()
        .startsWith("DEMO-")
    )
      throw new Error(
        "Use a demo recipient starting with DEMO-. No real address is needed.",
      );
    if (amount > nex) throw new Error("Not enough NEX in your demo wallet.");
    nex -= amount;
  } else if (type === "swap") {
    if (action.direction === "buy") {
      if (amount > usdt) throw new Error("Not enough demo USDT.");
      received = Math.floor(amount / TOKEN_QUOTE);
      usdt -= amount;
      nex += received;
    } else if (action.direction === "sell") {
      if (amount > nex) throw new Error("Not enough demo NEX.");
      received = Math.floor(amount * TOKEN_QUOTE);
      nex -= amount;
      usdt += received;
    } else throw new Error("Choose a swap direction.");
    if (received < 1)
      throw new Error("Amount is too small for this demo swap.");
  } else throw new Error("Unknown wallet action.");
  if ([nex, usdt].some((v) => !Number.isSafeInteger(v) || v < 0 || v > 9e12))
    throw new Error("Demo wallet limit reached.");
  const transaction = {
    id,
    time,
    type,
    amount,
    received,
    direction: action.direction || null,
    recipient: type === "withdraw" ? String(action.recipient).trim() : null,
  };
  return {
    ...state,
    nex,
    usdt,
    transactions: [transaction, ...state.transactions].slice(0, 50),
  };
}
export const tokenAmount = (atoms) =>
  (atoms / ATOMS).toLocaleString("en-US", { maximumFractionDigits: 6 });
