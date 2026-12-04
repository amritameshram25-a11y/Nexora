import { useMemo, useState } from "react";
import { TOKEN_QUOTE } from "../services/demo-wallet.js";
const ranges = ["1 day", "7 days", "1 month", "All time"];
export default function TokenChart() {
  const [range, setRange] = useState(0),
    [selected, setSelected] = useState(null);
  const candles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const open = 0.033 + Math.sin(i * 0.72 + range) * 0.0014 + i * 0.0001,
          close = open + Math.sin(i * 2.1 + range) * 0.0009;
        return {
          open,
          close,
          high: Math.max(open, close) + 0.0006,
          low: Math.min(open, close) - 0.0005,
        };
      }),
    [range],
  );
  const y = (v) => 220 - ((v - 0.029) / 0.012) * 180;
  const item = selected === null ? null : candles[selected];
  return (
    <section
      className="token-chart token-panel"
      aria-label="Illustrative Nexora token price chart"
    >
      <header>
        <div>
          <strong>${(item ? item.close : TOKEN_QUOTE).toFixed(8)}</strong>
          <small>
            {item
              ? `Sample candle ${selected + 1}`
              : "+2.41% · Sample market data"}
          </small>
        </div>
        <div
          className="token-chart__ranges"
          role="group"
          aria-label="Chart period"
        >
          {ranges.map((r, i) => (
            <button
              type="button"
              key={r}
              aria-pressed={i === range}
              onClick={() => {
                setRange(i);
                setSelected(null);
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </header>
      <svg
        viewBox="0 0 760 270"
        role="img"
        aria-label={`Sample candlestick chart for ${ranges[range]}. Illustrative data, not live prices.`}
      >
        {[0.032, 0.036, 0.04].map((p) => (
          <g key={p}>
            <line x1="48" x2="745" y1={y(p)} y2={y(p)} stroke="#91bfd220" />
            <text x="0" y={y(p) + 4} fill="#8cb1c2" fontSize="11">
              {p.toFixed(3)}
            </text>
          </g>
        ))}
        {candles.map((c, i) => (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`Sample candle ${i + 1}: close ${c.close.toFixed(6)} dollars`}
            onMouseEnter={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(i);
              }
            }}
          >
            <rect
              x={51 + i * 26.5}
              y="0"
              width="25"
              height="230"
              fill={selected === i ? "#ffffff06" : "transparent"}
            />
            <line
              x1={63 + i * 26.5}
              x2={63 + i * 26.5}
              y1={y(c.high)}
              y2={y(c.low)}
              stroke={c.close >= c.open ? "#0cbd82" : "#ff8768"}
            />
            <rect
              x={54 + i * 26.5}
              y={Math.min(y(c.open), y(c.close))}
              width="18"
              height={Math.max(3, Math.abs(y(c.open) - y(c.close)))}
              rx="1"
              fill={c.close >= c.open ? "#0cbd82" : "#ff8768"}
            />
          </g>
        ))}
        {["Start", "25%", "50%", "75%", "Now"].map((t, i) => (
          <text key={t} x={54 + i * 167} y="260" fill="#8cb1c2" fontSize="11">
            {t}
          </text>
        ))}
      </svg>
      <p>Illustrative historical series · Select a candle to inspect</p>
    </section>
  );
}
