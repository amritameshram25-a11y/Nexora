import { useState } from "react";
import { ATOMS, TOKEN_QUOTE, tokenAmount } from "../services/demo-wallet.js";
export default function WalletActionDialog({
  type,
  wallet,
  onSubmit,
  onClose,
}) {
  const [amount, setAmount] = useState(""),
    [recipient, setRecipient] = useState("DEMO-NEXORA-FRIEND"),
    [direction, setDirection] = useState("buy"),
    [error, setError] = useState("");
  const title =
    type === "deposit"
      ? "Deposit demo NEX"
      : type === "withdraw"
        ? "Withdraw demo NEX"
        : "Swap demo tokens";
  const inputCurrency = type === "swap" && direction === "buy" ? "USDT" : "NEX";
  const outputCurrency = direction === "buy" ? "NEX" : "USDT";
  const estimate =
    Number(amount) * (direction === "buy" ? 1 / TOKEN_QUOTE : TOKEN_QUOTE);
  function submit(event) {
    event.preventDefault();
    try {
      onSubmit({ type, amount, recipient, direction });
      onClose();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div
      className="token-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="token-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wallet-action-title"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
      >
        <header>
          <div>
            <small>VIRTUAL WALLET</small>
            <h2 id="wallet-action-title">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wallet action"
          >
            ×
          </button>
        </header>
        <p className="token-info-note">
          Demo only. No money or cryptocurrency is transferred.
        </p>
        <form onSubmit={submit}>
          {type === "swap" && (
            <label>
              Direction
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
              >
                <option value="buy">USDT → NEX</option>
                <option value="sell">NEX → USDT</option>
              </select>
            </label>
          )}
          <label>
            Amount ({inputCurrency})
            <input
              autoFocus
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              aria-label="Wallet amount"
              required
            />
          </label>
          <div className="token-available">
            Available:{" "}
            {tokenAmount(inputCurrency === "NEX" ? wallet.nex : wallet.usdt)}{" "}
            {inputCurrency}
            {type !== "deposit" && (
              <button
                type="button"
                onClick={() =>
                  setAmount(
                    String(
                      (inputCurrency === "NEX" ? wallet.nex : wallet.usdt) /
                        ATOMS,
                    ),
                  )
                }
              >
                MAX
              </button>
            )}
          </div>
          {type === "withdraw" && (
            <label>
              Demo recipient
              <input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                aria-label="Demo recipient"
                required
              />
              <small>
                Use DEMO- followed by a name. Do not enter a real wallet
                address.
              </small>
            </label>
          )}
          {type === "swap" && (
            <div className="token-swap-estimate">
              <span>You receive approximately</span>
              <strong>
                {Number.isFinite(estimate) && estimate > 0
                  ? estimate.toLocaleString("en-US", {
                      maximumFractionDigits: 6,
                    })
                  : "0"}{" "}
                {outputCurrency}
              </strong>
              <small>
                Sample rate · 1 NEX = {TOKEN_QUOTE} USDT · No fees in this demo
              </small>
            </div>
          )}
          {error && (
            <p role="alert" className="token-error">
              {error}
            </p>
          )}
          <button className="token-primary" type="submit">
            {type === "deposit"
              ? "Add demo NEX"
              : type === "withdraw"
                ? "Confirm demo withdrawal"
                : "Confirm demo swap"}
          </button>
        </form>
      </section>
    </div>
  );
}
