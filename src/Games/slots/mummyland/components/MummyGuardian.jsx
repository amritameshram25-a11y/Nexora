import { useId } from "react";

export default function MummyGuardian() {
  const id = useId().replaceAll(":", "");
  return (
    <svg className="slot-guardian" viewBox="0 0 240 600" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-robe`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7e5ed0" />
          <stop offset=".45" stopColor="#342954" />
          <stop offset="1" stopColor="#171528" />
        </linearGradient>
        <linearGradient id={`${id}-wrap`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d5c1d9" />
          <stop offset="1" stopColor="#77637d" />
        </linearGradient>
      </defs>
      <path
        d="M29 570 40 318Q52 238 119 228q74 5 86 95l27 247Z"
        fill={`url(#${id}-robe)`}
        stroke="#b99768"
        strokeWidth="5"
      />
      <path
        d="M39 338Q-1 160 48 75q75-109 151 0 53 85 8 263l-45-57-87-2Z"
        fill="#48316e"
        stroke="#b99768"
        strokeWidth="5"
      />
      <ellipse
        cx="123"
        cy="177"
        rx="64"
        ry="96"
        fill={`url(#${id}-wrap)`}
        stroke="#7d6d8f"
        strokeWidth="4"
      />
      <path
        d="M62 119q65 38 126-7M60 143l131 30M59 183q66-30 132-1M66 209l115 28M83 246l82-26M73 88l101 26"
        fill="none"
        stroke="#584b66"
        strokeWidth="11"
      />
      <path d="m73 156 40 5-4 22-32-7Zm99-1-40 7 3 22 34-8Z" fill="#14111d" />
      <path
        className="mummy-eyes"
        d="m83 164 19 3-3 8-15-3m75-8-18 4 3 8 15-4"
        fill="#ffdc66"
      />
      <path
        d="M119 186 107 211l25 1M97 228q25 15 49-3"
        stroke="#493c54"
        strokeWidth="5"
        fill="none"
      />
      <path
        d="M57 287q65 69 134-1l-9 43q-61 57-116 0Z"
        fill="#c29b4d"
        stroke="#f7d784"
        strokeWidth="3"
      />
      <path
        d="m79 298 12 37m14-25 5 35m17-32-1 34m19-37-7 33m25-42-13 33"
        stroke="#386f76"
        strokeWidth="8"
      />
      <g className="mummy-arms">
        <path
          d="M51 367 28 455l73 31 22-37-48-20 21-69m92 1 29 93-67 29-24-37 45-22-19-68"
          fill={`url(#${id}-wrap)`}
          stroke="#77637d"
          strokeWidth="6"
        />
        <path
          d="m44 400 33 13m-42 16 42 18m-29 21 26-34m120-34-33 13m42 16-42 18m29 21-26-34"
          stroke="#65556d"
          strokeWidth="7"
        />
      </g>
      <path
        d="M105 357h36v214h-36Z"
        fill="#ad7935"
        stroke="#dfbd74"
        strokeWidth="3"
      />
      <path
        d="m119 370-11 23 14 23-11 23 14 23-11 23 14 23"
        fill="none"
        stroke="#4c6371"
        strokeWidth="5"
      />
    </svg>
  );
}
