export default function RaceCar({ color }) {
  return (
    <svg viewBox="0 0 100 190" className="race-car" aria-hidden="true">
      <defs>
        <linearGradient id={`car-${color}`} x1="0" x2="1">
          <stop stopColor={color === "blue" ? "#143ecf" : "#c84b05"} />
          <stop
            offset=".5"
            stopColor={color === "blue" ? "#4e96ff" : "#ffa538"}
          />
          <stop
            offset="1"
            stopColor={color === "blue" ? "#133bb3" : "#a84308"}
          />
        </linearGradient>
      </defs>
      <path
        d="M21 35 28 11Q50 1 72 11L80 35 88 74V145L77 179Q50 188 23 179L12 145V74Z"
        fill={`url(#car-${color})`}
        stroke={color === "blue" ? "#87b6ff" : "#ffd187"}
        strokeWidth="2"
      />
      <path d="M28 51Q50 38 73 51L77 81 24 81Z" fill="#061325" />
      <path d="M27 90 74 90 72 138 29 138Z" fill="#09192d" />
      <path d="M27 150H74L70 170H32Z" fill="#15334e" />
      <path d="M20 35 33 30M68 30 80 35" stroke="#d7f2ff" strokeWidth="5" />
      <path d="M22 170 34 174M66 174 78 170" stroke="#ff274e" strokeWidth="5" />
      <path
        d="M11 76v32M89 76v32M11 131v23M89 131v23"
        stroke="#080d14"
        strokeWidth="8"
      />
    </svg>
  );
}
