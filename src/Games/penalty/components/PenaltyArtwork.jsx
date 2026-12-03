function PenaltyArtwork() {
  return (
    <svg
      className="game-card__artwork penalty-card__artwork"
      viewBox="0 0 250 210"
      role="img"
      aria-label="Football on a penalty field"
    >
      <defs>
        <radialGradient id="penaltyBall" cx="34%" cy="24%" r="72%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".58" stopColor="#edf3ef" />
          <stop offset=".82" stopColor="#d0ddd7" />
          <stop offset="1" stopColor="#91a39c" />
        </radialGradient>
        <clipPath id="penaltyBallClip">
          <circle cx="125" cy="117" r="73" />
        </clipPath>
        <filter id="penaltyShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <ellipse
        cx="126"
        cy="190"
        rx="91"
        ry="14"
        fill="#052d25"
        opacity=".62"
        filter="url(#penaltyShadow)"
      />
      <g clipPath="url(#penaltyBallClip)">
        <circle
          cx="125"
          cy="117"
          r="73"
          fill="url(#penaltyBall)"
          stroke="#edf3ef"
          strokeWidth="2"
        />

        <path
          d="m125 76 24 17-9 28h-30l-9-28Z"
          fill="#1d2c25"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m101 93-22-16-25 20 12 29 25 11Z"
          fill="#2c3c34"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m149 93 22-16 25 20-12 29-25 11Z"
          fill="#26382f"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m91 137-25-11-16 30 27 24 39-17Z"
          fill="#3a4849"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m159 137 25-11 16 30-27 24-39-17Z"
          fill="#33433b"
          stroke="#edf3ef"
          strokeWidth="2"
        />

        <path
          d="m125 76 24 17 30-16-19-38Z"
          fill="#eef4f0"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m101 93-22-16-30 20-10-32 40-29Z"
          fill="#fbfcfb"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m149 93 22-16 30 20 10-32-40-29Z"
          fill="#f5f8f5"
          stroke="#edf3ef"
          strokeWidth="2"
        />

        <path
          d="m79 36 46-22 46 22-11 41-35 18-35-18Z"
          fill="#ffffff"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m125 14-46 22 46 23Z"
          fill="#f7faf8"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m125 14 46 22-46 23Z"
          fill="#eef4f0"
          stroke="#edf3ef"
          strokeWidth="2"
        />

        <path
          d="m66 126-28 8-17 28 29 13 27-19Z"
          fill="#eef3ef"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m184 126 28 8 17 28-29 13-27-19Z"
          fill="#edf3ef"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <path
          d="m77 180 39-17 17 27 39-17-18 36H77Z"
          fill="#edf3ef"
          stroke="#edf3ef"
          strokeWidth="2"
        />
        <ellipse
          cx="125"
          cy="117"
          rx="73"
          ry="73"
          fill="none"
          stroke="#c3d0cb"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

export default PenaltyArtwork;
