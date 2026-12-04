export default function Tokenomics({ allocation }) {
  let offset = 0;
  return (
    <section className="tokenomics">
      <h2>Why Nexora Token?</h2>
      <div className="token-utilities">
        {[
          {
            title: "In-game utility",
            icon: "◈",
            text: "A place for the NEX experience across the Nexora ecosystem.",
          },
          {
            title: "Buyback tracking",
            icon: "⇄",
            text: "A dedicated view for future verified buyback activity.",
          },
          {
            title: "Supply transparency",
            icon: "◎",
            text: "Explore allocation and token burn reports in one place.",
          },
          {
            title: "Your token wallet",
            icon: "▣",
            text: "Manage virtual balances and review your demo activity.",
          },
        ].map((c) => (
          <article key={c.title}>
            <span>{c.icon}</span>
            <small>ECOSYSTEM PREVIEW</small>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      <div className="token-panel token-allocation">
        <div className="token-allocation__title">
          <h2>Tokenomics</h2>
          <p>Illustrative allocation · 1 billion NEX</p>
        </div>
        <div className="token-allocation__body">
          <svg
            viewBox="0 0 240 240"
            role="img"
            aria-label="Illustrative allocation of one billion Nexora tokens"
          >
            <circle
              cx="120"
              cy="120"
              r="86"
              fill="none"
              stroke="#0b2a38"
              strokeWidth="32"
            />
            {allocation.map((a) => {
              const current = offset;
              offset += a.percent;
              return (
                <circle
                  key={a.name}
                  cx="120"
                  cy="120"
                  r="86"
                  fill="none"
                  stroke={a.color}
                  strokeWidth="32"
                  pathLength="100"
                  strokeDasharray={`${a.percent - 0.7} ${100 - a.percent + 0.7}`}
                  strokeDashoffset={-current}
                  transform="rotate(-90 120 120)"
                />
              );
            })}
            <text
              x="120"
              y="116"
              textAnchor="middle"
              fill="#edf8fc"
              fontSize="28"
              fontWeight="700"
            >
              1 B
            </text>
            <text
              x="120"
              y="140"
              textAnchor="middle"
              fill="#8cb4c5"
              fontSize="12"
            >
              NEX SUPPLY
            </text>
          </svg>
          <ul>
            {allocation.map((a) => (
              <li key={a.name}>
                <span style={{ background: a.color }} />
                <strong>{a.name}</strong>
                <b>{a.percent}%</b>
              </li>
            ))}
          </ul>
        </div>
        <p className="token-info-note">
          Allocation is a sample configuration. Official token details can be
          supplied when the project publishes them.
        </p>
      </div>
    </section>
  );
}
