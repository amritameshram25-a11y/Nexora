import { useId } from "react";
const GEM_COLORS = {
  ruby: ["#ffaaaa", "#df142f", "#760d32"],
  emerald: ["#a1ffac", "#1cbf63", "#075d46"],
  sapphire: ["#b8eaff", "#2789fa", "#183d99"],
  amethyst: ["#ffb1fb", "#c642e4", "#5c167d"],
};
export default function SlotSymbol({ cell, small = false }) {
  const id = useId().replaceAll(":", ""),
    gold = `gold-${id}`,
    gem = `gem-${id}`;
  const symbol = cell?.symbol || "empty";
  const colors = GEM_COLORS[symbol];
  return (
    <svg
      viewBox="0 0 100 100"
      className={`slot-symbol slot-symbol--${symbol}${small ? " is-small" : ""}`}
      role="img"
      aria-label={symbol === "coin" ? `Coin ${cell.value} times` : symbol}
    >
      <defs>
        <linearGradient id={gold} x1="0" x2=".5" y1="0" y2="1">
          <stop stopColor="#fff4b6" />
          <stop offset=".25" stopColor="#ffd464" />
          <stop offset=".55" stopColor="#a66016" />
          <stop offset=".8" stopColor="#f8cb57" />
          <stop offset="1" stopColor="#9b5314" />
        </linearGradient>
        {colors && (
          <linearGradient id={gem} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={colors[0]} />
            <stop offset=".45" stopColor={colors[1]} />
            <stop offset="1" stopColor={colors[2]} />
          </linearGradient>
        )}
      </defs>
      {colors && (
        <g stroke={colors[2]} strokeWidth="2">
          <path d="M27 13h46l18 27-41 49L9 40Z" fill={`url(#${gem})`} />
          <path
            d="m27 13 11 27 12 49 12-49 11-27M9 40h82M27 13l23 12 23-12M38 40l12-15 12 15"
            fill="none"
            stroke={colors[0]}
            strokeOpacity=".55"
          />
          <path d="m12 39 15-23 11 24Z" fill="#fff" opacity=".35" />
          <path d="m52 30 8 10-10 39-10-39Z" fill="#fff" opacity=".13" />
          <path
            d="M27 13h46l18 27"
            fill="none"
            stroke={colors[0]}
            strokeWidth="3"
          />
        </g>
      )}
      {symbol === "seven" && (
        <g>
          <text
            x="51"
            y="85"
            textAnchor="middle"
            fill="#6d0017"
            stroke="#fff1ad"
            strokeWidth="6"
            fontWeight="900"
            fontSize="91"
            fontStyle="italic"
          >
            7
          </text>
          <text
            x="51"
            y="85"
            textAnchor="middle"
            fill="#e32338"
            stroke="#a40e25"
            strokeWidth="1.5"
            fontWeight="900"
            fontSize="91"
            fontStyle="italic"
          >
            7
          </text>
          <path d="M20 18h50" stroke="#ff9b8b" strokeWidth="3" />
        </g>
      )}
      {symbol === "bell" && (
        <g fill={`url(#${gold})`} stroke="#8a4a11" strokeWidth="2">
          <path d="M17 72c13-7 13-27 15-39 3-22 33-22 36 0 2 12 2 32 15 39Z" />
          <ellipse cx="50" cy="73" rx="34" ry="10" />
          <circle cx="50" cy="82" r="10" />
          <circle cx="50" cy="14" r="6" />
          <path
            d="M37 31c-4 8-5 22-7 30"
            fill="none"
            stroke="#fff3ba"
            strokeWidth="5"
          />
        </g>
      )}
      {symbol === "bar" && (
        <g>
          <rect
            x="8"
            y="24"
            width="84"
            height="53"
            rx="8"
            fill="#131421"
            stroke={`url(#${gold})`}
            strokeWidth="5"
          />
          <path d="M14 31h72M14 70h72" stroke="#b99655" strokeWidth="1" />
          <text
            x="50"
            y="61"
            textAnchor="middle"
            fill={`url(#${gold})`}
            fontSize="32"
            fontWeight="900"
          >
            BAR
          </text>
        </g>
      )}
      {symbol === "coin" && (
        <g>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill={`url(#${gold})`}
            stroke="#8a521b"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="#fff0a1"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="29"
            fill="#704021"
            fillOpacity=".18"
            stroke="#975c25"
          />
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fill="#542d0d"
            fontWeight="800"
            fontSize={cell.value >= 100 ? "29" : "37"}
          >
            {cell.value}×
          </text>
          <path
            d="M24 28q12-15 30-14"
            fill="none"
            stroke="#fff6c2"
            strokeWidth="4"
          />
        </g>
      )}
      {symbol === "collect" && (
        <g>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="#b52132"
            stroke={`url(#${gold})`}
            strokeWidth="6"
          />
          <path
            d="m28 43 21 21 23-27M49 64V24"
            fill="none"
            stroke="#ffdf7f"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="50"
            y="84"
            textAnchor="middle"
            fill="#fff0b7"
            fontSize="11"
            fontWeight="800"
          >
            COLLECT
          </text>
        </g>
      )}
      {["ankh", "eye", "wave", "vase"].includes(symbol) && (
        <g>
          <rect
            x="13"
            y="9"
            width="74"
            height="82"
            rx="16"
            fill={
              symbol === "wave"
                ? "#174c43"
                : symbol === "vase"
                  ? "#3d4855"
                  : symbol === "eye"
                    ? "#7e4b18"
                    : "#69472e"
            }
            stroke={`url(#${gold})`}
            strokeWidth="4"
          />
          <rect
            x="20"
            y="16"
            width="60"
            height="68"
            rx="11"
            fill="none"
            stroke="#f7cb7044"
          />
          {symbol === "ankh" ? (
            <g
              fill="none"
              stroke={`url(#${gold})`}
              strokeWidth="9"
              strokeLinejoin="round"
            >
              <ellipse cx="50" cy="34" rx="13" ry="17" />
              <path d="M50 51v31M30 58h40" />
            </g>
          ) : symbol === "eye" ? (
            <g fill="none" stroke="#ffda7c" strokeWidth="4">
              <path d="M23 40q27-27 54 0-27 24-54 0Zm27 13v20l-10 7M77 40l-9 23M28 61q14 14 27-3" />
              <circle cx="50" cy="39" r="8" fill="#ffdc78" />
            </g>
          ) : symbol === "wave" ? (
            <g fill="none" stroke="#a6df9d" strokeWidth="5">
              <path d="m25 31 9-5 9 5 9-5 9 5 12-5m-48 23 9-5 9 5 9-5 9 5 12-5m-48 23 9-5 9 5 9-5 9 5 12-5" />
            </g>
          ) : (
            <g fill={`url(#${gold})`} stroke="#d8b47f" strokeWidth="2">
              <path d="M38 22h24l-4 16c-1 6 17 14 12 30-4 12-36 12-40 0-5-16 13-24 12-30Z" />
              <path
                d="M32 58h36M35 69h30"
                fill="none"
                stroke="#574230"
                strokeWidth="3"
              />
            </g>
          )}
        </g>
      )}
      {symbol === "scarab" && (
        <g fill="#72cca4" stroke={`url(#${gold})`} strokeWidth="3">
          <path
            d="M42 24 32 12M58 24 68 12M28 45 13 34m15 25L9 60m24 12L17 85m55-40 15-11M72 59l19 1M67 72l16 13"
            fill="none"
          />
          <ellipse cx="50" cy="55" rx="25" ry="31" fill="#176f65" />
          <path d="M50 25v60M27 48h46" fill="none" />
          <circle cx="50" cy="23" r="10" fill="#2b9a83" />
          <path
            d="M34 36q6-8 12-7"
            stroke="#b5ffe0"
            fill="none"
            strokeWidth="4"
          />
        </g>
      )}
      {symbol === "stone" && (
        <g>
          <path
            d="M7 6h86v88H7Z"
            fill="#5b463a"
            stroke="#a38459"
            strokeWidth="3"
          />
          <path
            d="m10 18 30 4 4 20 20 3 12 29 17 9M42 8l-2 14M44 42 21 64l-12 2M64 45l25-18M21 64l14 29"
            fill="none"
            stroke="#312d29"
            strokeWidth="3"
          />
          <path
            d="M13 12h74M12 12v75"
            stroke="#c5a57566"
            strokeWidth="3"
            fill="none"
          />
        </g>
      )}
      {symbol === "empty" && <circle cx="50" cy="50" r="8" fill="#ffffff10" />}
    </svg>
  );
}
