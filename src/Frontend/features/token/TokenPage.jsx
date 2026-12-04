import { useEffect, useState } from "react";
import { useTokenWallet } from "./hooks/useTokenWallet.js";
import { getTokenOverview } from "./services/token.api.js";
import TokenWallet from "./components/TokenWallet.jsx";
import TokenChart from "./components/TokenChart.jsx";
import Tokenomics from "./components/Tokenomics.jsx";
import "./styles/token.css";
const usd = (value) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
function ActivityPanel({ title, description, rows }) {
  return (
    <section className="token-panel token-activity">
      <header>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <span className="token-activity__symbol">
          {title.includes("buyback") ? "⇄" : "♨"}
        </span>
      </header>
      <span>
        Total {title.includes("buyback") ? "bought back" : "burned"} · demo
      </span>
      <strong>
        {rows.reduce((a, b) => a + b.tokens, 0).toLocaleString("en-US")}{" "}
        <small>NEX</small>
      </strong>
      <h3>Latest {title.includes("buyback") ? "buybacks" : "burns"}</h3>
      <div className="token-table-scroll">
        <table>
          <thead>
            <tr>
              <th>NEX</th>
              <th>Value (USD)</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.date}>
                <td>{r.tokens.toLocaleString("en-US")}</td>
                <td>{usd(r.amount)}</td>
                <td>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="token-info-note">
        Sample activity · Not on-chain transactions
      </p>
    </section>
  );
}
export default function TokenPage() {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [tab, setTab] = useState("statistics"),
    [showAll, setShowAll] = useState(false),
    [resource, setResource] = useState("");
  const wallet = useTokenWallet();
  useEffect(() => {
    const controller = new AbortController();
    getTokenOverview({ signal: controller.signal })
      .then((v) => {
        if (!controller.signal.aborted) setData(v);
      })
      .catch((e) => {
        if (e.name !== "AbortError")
          setError("Could not load the token overview.");
      });
    return () => controller.abort();
  }, []);
  if (error)
    return (
      <main className="token-page">
        <p role="alert">{error}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    );
  if (!data)
    return (
      <main className="token-page" aria-busy="true">
        Loading Nexora Token…
      </main>
    );
  return (
    <main className="token-page">
      <header className="token-page__heading">
        <div className="token-title">
          <span className="token-coin">N</span>
          <h1>
            {data.name} <small>{data.symbol}</small>
          </h1>
        </div>
        <span className="token-demo-badge">DEMO MARKET & WALLET</span>
      </header>
      <div className="token-market-strip">
        <span>
          <small>Sample price</small>
          <b>${data.quote.toFixed(8)}</b>
          <em>+{data.change}% (24h)</em>
        </span>
        <span>
          <small>Volume (24h)</small>
          <b>{usd(data.volume)}</b>
        </span>
        <span>
          <small>Holders</small>
          <b>{data.holders.toLocaleString("en-US")}</b>
        </span>
      </div>
      <div className="token-top-grid">
        <div className="token-overview">
          <section className="token-panel token-sale">
            <span>Collected · demo token sale</span>
            <h2>
              {usd(data.sale.collected)}{" "}
              <small>of {usd(data.sale.target)}</small>
            </h2>
            <div
              className="token-sale__progress"
              role="progressbar"
              aria-label="Demo token sale progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(
                (data.sale.collected / data.sale.target) * 100,
              )}
            >
              <span
                style={{
                  width: `${Math.min(100, (data.sale.collected / data.sale.target) * 100)}%`,
                }}
              />
            </div>
            <dl>
              <div>
                <dt>Sale progress</dt>
                <dd>
                  {((data.sale.collected / data.sale.target) * 100).toFixed(1)}%
                </dd>
              </div>
              <div>
                <dt>Participants</dt>
                <dd>{data.sale.participants.toLocaleString("en-US")}</dd>
              </div>
              <div>
                <dt>Supply in sample sale</dt>
                <dd>{data.sale.supply / 1e6} M NEX</dd>
              </div>
            </dl>
            <button
              className="token-primary"
              type="button"
              onClick={() =>
                document
                  .getElementById("token-wallet")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              Go to my wallet
            </button>
            <p className="token-info-note">
              Preview figures only. No sale or investment is taking place.
            </p>
          </section>
          <section className="token-panel token-overview-note">
            <span className="token-eyebrow">BUILT AROUND NEXORA</span>
            <h2>One token. Your ecosystem.</h2>
            <p>
              Explore NEX, follow the token overview and manage your virtual
              balance in one place.
            </p>
            <span className="token-overview-coin" aria-hidden="true">
              N
            </span>
          </section>
        </div>
        <TokenWallet {...wallet} />
      </div>
      <div
        className="token-section-tabs"
        role="tablist"
        aria-label="Token details"
      >
        <button
          type="button"
          role="tab"
          id="token-statistics-tab"
          aria-controls="token-statistics"
          aria-selected={tab === "statistics"}
          onClick={() => setTab("statistics")}
        >
          Statistics
        </button>
        <button
          type="button"
          role="tab"
          id="tokenomics-tab"
          aria-controls="tokenomics-panel"
          aria-selected={tab === "tokenomics"}
          onClick={() => setTab("tokenomics")}
        >
          Tokenomics
        </button>
      </div>
      {tab === "statistics" ? (
        <section
          id="token-statistics"
          role="tabpanel"
          aria-labelledby="token-statistics-tab"
        >
          <TokenChart />
          <div className="token-panel token-stat-rows">
            <div>
              <span>Volume (24h) · demo</span>
              <b>{usd(data.volume)}</b>
            </div>
            <div>
              <span>Holders · demo</span>
              <b>{data.holders.toLocaleString("en-US")}</b>
            </div>
          </div>
          <div className="token-activity-grid">
            <ActivityPanel
              title="Token buyback"
              description="A place for Nexora's future buyback reports."
              rows={data.buybacks}
            />
            <ActivityPanel
              title="Token burning"
              description="Track supply reduction when verified reports are connected."
              rows={data.burns}
            />
          </div>
          <section className="token-panel token-participants">
            <h2>
              Top token sale participants <span>Sample</span>
            </h2>
            <div className="token-table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>№</th>
                    <th>Participant</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.participants.slice(0, showAll ? 12 : 5).map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name}</td>
                      <td>
                        {p.amount.toLocaleString("en-US")} <small>USDT</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show less" : "Show more"}
            </button>
          </section>
        </section>
      ) : (
        <section
          id="tokenomics-panel"
          role="tabpanel"
          aria-labelledby="tokenomics-tab"
        >
          <Tokenomics allocation={data.allocation} />
        </section>
      )}
      <section className="token-resources">
        <h2>Resources</h2>
        <div>
          {["LitePaper", "Market listing", "Contract", "Liquidity"].map(
            (name) => (
              <button
                key={name}
                type="button"
                onClick={() => setResource(name)}
              >
                <span>
                  {name === "Contract" ? "⌘" : name === "Liquidity" ? "◈" : "▤"}
                </span>
                {name}
                <small>Project link</small>
              </button>
            ),
          )}
        </div>
        {resource && (
          <p className="token-info-note" role="status">
            {resource} link is not configured yet. Add the verified Nexora
            resource when available.
          </p>
        )}
      </section>
      <section className="token-faq">
        <h2>FAQ</h2>
        {data.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <footer className="token-page__footer">
        Nexora Token preview · Virtual balances only · No real cryptocurrency
        transfers
      </footer>
    </main>
  );
}
