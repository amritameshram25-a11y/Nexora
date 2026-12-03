function InstantDoubleArtwork() {
  return (
    <svg
      className="game-card__artwork instant-double-card__artwork"
      viewBox="0 0 250 210"
      role="img"
      aria-label="Red Nexora card with a two-times symbol"
    >
      <defs>
        <linearGradient id="instantDoubleCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff695d" />
          <stop offset="1" stopColor="#e72f3c" />
        </linearGradient>
      </defs>
      <ellipse cx="128" cy="197" rx="94" ry="13" fill="#155134" opacity=".58" />
      <g transform="translate(12 5) rotate(-8 112 112)">
        <rect x="29" y="22" width="180" height="214" rx="22" fill="#b72a35" />
        <rect
          x="20"
          y="10"
          width="180"
          height="214"
          rx="22"
          fill="url(#instantDoubleCard)"
          stroke="#ffb8ad"
          strokeWidth="3"
        />
        <rect
          x="29"
          y="19"
          width="162"
          height="196"
          rx="17"
          fill="none"
          stroke="#ffd0c4"
          strokeWidth="2"
          opacity=".62"
        />
        <g fill="#ffece8" transform="translate(83 43)">
          <circle cx="10" cy="8" r="6" />
          <circle cx="22" cy="10" r="5" />
          <path d="M1 25c0-6 4-10 9-10s9 4 9 10v2H1zm18-8c5 0 8 4 8 9v1h-6v-2c0-3-1-6-2-8z" />
          <text x="34" y="24" fontSize="16" fontWeight="700">
            2x
          </text>
        </g>
        <circle
          cx="111"
          cy="150"
          r="51"
          fill="#c82732"
          stroke="#ff8275"
          strokeWidth="3"
        />
        <circle
          cx="111"
          cy="150"
          r="42"
          fill="#b92230"
          stroke="#ffb2a7"
          strokeWidth="2"
        />
        <text
          x="111"
          y="166"
          fill="#fff5f2"
          fontSize="45"
          fontWeight="800"
          textAnchor="middle"
        >
          N
        </text>
      </g>
    </svg>
  );
}

export default InstantDoubleArtwork;
