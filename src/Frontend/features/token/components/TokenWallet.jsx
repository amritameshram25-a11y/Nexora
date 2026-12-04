import { useEffect, useRef, useState } from "react";
import { ATOMS, TOKEN_QUOTE, tokenAmount } from "../services/demo-wallet.js";
import WalletActionDialog from "./WalletActionDialog.jsx";
export default function TokenWallet({ wallet, transact, reset, notice }) {
  const [action, setAction] = useState(null),
    [status, setStatus] = useState(""),
    [filter, setFilter] = useState("all"),
    [resetOpen, setResetOpen] = useState(false);
  const trigger = useRef(null);
  useEffect(() => {
    if (!action) return;
    const before = document.activeElement;
    const listener = (e) => {
      if (e.key !== "Tab") return;
      const dialog = document.querySelector(".token-modal");
      if (!dialog) return;
      const fields = [...dialog.querySelectorAll("button,input,select")].filter(
        (el) => !el.disabled,
      );
      if (e.shiftKey && document.activeElement === fields[0]) {
        e.preventDefault();
        fields.at(-1)?.focus();
      } else if (!e.shiftKey && document.activeElement === fields.at(-1)) {
        e.preventDefault();
        fields[0]?.focus();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
      before?.focus();
    };
  }, [action]);
  async function copy() {
    try {
      await navigator.clipboard.writeText("DEMO-NEXORA-LOCAL-WALLET");
      setStatus("Demo wallet ID copied. It cannot receive real funds.");
    } catch {
      setStatus("Demo ID: DEMO-NEXORA-LOCAL-WALLET");
    }
  }
  const transactions = wallet.transactions.filter(
    (t) => filter === "all" || t.type === filter,
  );
  return (
    <section
      className="token-wallet"
      id="token-wallet"
      aria-labelledby="token-wallet-title"
    >
      <div className="token-wallet__header">
        <div>
          <span className="token-eyebrow">YOUR NEXORA WALLET</span>
          <h2 id="token-wallet-title">
            My wallet <span>DEMO</span>
          </h2>
        </div>
        <span className="token-coin token-coin--small">N</span>
      </div>
      <div className="token-wallet__balance">
        <span>Total demo value</span>
        <strong>
          $
          {((wallet.nex * TOKEN_QUOTE + wallet.usdt) / ATOMS).toLocaleString(
            "en-US",
            { minimumFractionDigits: 2, maximumFractionDigits: 2 },
          )}
        </strong>
        <small>Estimated using the sample NEX quote</small>
      </div>
      <div className="token-assets">
        <div>
          <span className="token-coin token-coin--tiny">N</span>
          <div>
            <strong>Nexora Token</strong>
            <small>NEX</small>
          </div>
          <b>
            {tokenAmount(wallet.nex)}
            <small>NEX</small>
          </b>
        </div>
        <div>
          <span className="token-usdt">₮</span>
          <div>
            <strong>Tether demo</strong>
            <small>USDT</small>
          </div>
          <b>
            {tokenAmount(wallet.usdt)}
            <small>USDT</small>
          </b>
        </div>
      </div>
      <div className="token-wallet__actions">
        {["deposit", "withdraw", "swap"].map((type) => (
          <button
            key={type}
            type="button"
            ref={type === "deposit" ? trigger : null}
            onClick={() => setAction(type)}
          >
            <span aria-hidden="true">
              {type === "deposit" ? "+" : type === "withdraw" ? "−" : "⇄"}
            </span>
            {type[0].toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      <div className="token-wallet-id">
        <span>Local demo wallet</span>
        <button type="button" onClick={copy}>
          Copy demo ID
        </button>
      </div>
      <p role="status" className="token-wallet-status">
        {status || notice || "Virtual balances only · No blockchain connection"}
      </p>
      <div className="token-history-heading">
        <h3>Transaction history</h3>
        <select
          aria-label="Filter wallet transactions"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["all", "deposit", "withdraw", "swap"].map((t) => (
            <option value={t} key={t}>
              {t === "all"
                ? "All transactions"
                : t[0].toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
      </div>
      {transactions.length ? (
        <ul className="token-transactions">
          {transactions.map((t) => (
            <li key={t.id}>
              <span className={`token-tx-icon token-tx-icon--${t.type}`}>
                {t.type === "swap" ? "⇄" : t.type === "deposit" ? "+" : "−"}
              </span>
              <div>
                <strong>
                  {t.type[0].toUpperCase() + t.type.slice(1)}{" "}
                  <small>Demo complete</small>
                </strong>
                <time dateTime={new Date(t.time).toISOString()}>
                  {new Date(t.time).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </div>
              <b>
                {t.type === "deposit" ? "+" : t.type === "withdraw" ? "−" : ""}
                {tokenAmount(t.amount)}{" "}
                {t.type === "swap" && t.direction === "buy" ? "USDT" : "NEX"}
                {t.type === "swap" && (
                  <small>
                    Received {tokenAmount(t.received)}{" "}
                    {t.direction === "buy" ? "NEX" : "USDT"}
                  </small>
                )}
              </b>
            </li>
          ))}
        </ul>
      ) : (
        <div className="token-history-empty">
          <span>⇄</span>
          <strong>No transactions yet</strong>
          <p>Try a demo deposit, withdrawal or swap.</p>
        </div>
      )}
      <button
        className="token-reset"
        type="button"
        onClick={() => setResetOpen(true)}
      >
        Reset demo wallet
      </button>
      {resetOpen && (
        <div className="token-reset-confirm">
          <p>
            Restore 2,500 NEX and 100 USDT and clear this local demo history?
          </p>
          <button
            type="button"
            onClick={() => {
              reset();
              setResetOpen(false);
              setStatus("Demo wallet reset.");
            }}
          >
            Reset virtual balance
          </button>
          <button type="button" onClick={() => setResetOpen(false)}>
            Cancel
          </button>
        </div>
      )}
      {action && (
        <WalletActionDialog
          type={action}
          wallet={wallet}
          onClose={() => setAction(null)}
          onSubmit={(a) => {
            transact(a);
            setStatus(
              "Demo transaction completed. No real funds were transferred.",
            );
          }}
        />
      )}
    </section>
  );
}
