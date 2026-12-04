export default function Plane() {
  return (
    <g className="aviator-plane-art">
      <path
        d="M-51 4 -22 -6 8 -10 37 -7 56 -1 58 4 14 11 -22 10Z"
        fill="#e73145"
        stroke="#ff7181"
        strokeWidth="2"
      />
      <path
        d="M-7 -7 -19 -32 -8 -34 17 -8M-10 9 -28 31 -15 32 22 8M-41 3 -51 -14 -43 -16 -29 0"
        fill="#f24a5c"
        stroke="#ff8390"
        strokeWidth="1.5"
      />
      <path d="M17 -9 31 -8 36 -2 13 -2Z" fill="#b5e0e9" />
      <path
        d="M57 -12v27"
        stroke="#f7c7c9"
        strokeWidth="3"
        className="aviator-propeller"
      />
      <path d="M-24 11 -21 18M27 10 30 16" stroke="#818890" strokeWidth="3" />
      <circle cx="-21" cy="19" r="4" fill="#10151c" />
      <circle cx="30" cy="17" r="4" fill="#10151c" />
    </g>
  );
}
