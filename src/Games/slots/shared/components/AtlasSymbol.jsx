import atlas from "../assets/symbols.webp";
const positions = {
  grapes: 0,
  apple: 1,
  plum: 2,
  orange: 3,
  blueCandy: 4,
  greenCandy: 5,
  heart: 6,
  lollipop: 7,
  banknote: 8,
  moneyScatter: 8,
  ingot: 9,
  coin: 10,
  collect: 10,
  clover: 11,
  diamond: 12,
  sapphire: 12,
  ruby: 6,
  emerald: 11,
  amethyst: 0,
  seven: 13,
  bell: 14,
  bar: 15,
};
export default function AtlasSymbol({ cell }) {
  const index = positions[cell.symbol] ?? 12;
  return (
    <span
      role="img"
      aria-label={`${cell.symbol}${cell.value ? ` ${cell.value} times` : ""}`}
      className={`slot-art-symbol art-${cell.symbol}`}
      style={{
        backgroundImage: `url("${atlas}")`,
        backgroundPosition: `${((index % 4) * 100) / 3}% ${(Math.floor(index / 4) * 100) / 3}%`,
      }}
    >
      {cell.value && <b>{cell.value}×</b>}
      {cell.symbol === "moneyScatter" && <b>VAULT</b>}
    </span>
  );
}
