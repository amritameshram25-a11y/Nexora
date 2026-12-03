function Artwork({ className, label }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 180"
      role="img"
      aria-label={label}
    >
      <rect
        x="28"
        y="40"
        width="104"
        height="104"
        rx="22"
        fill="#214a3c"
        stroke="#6de8aa"
        strokeWidth="3"
        transform="rotate(-12 80 90)"
      />
      <circle cx="60" cy="70" r="8" fill="#6de8aa" />
      <circle cx="100" cy="110" r="8" fill="#6de8aa" />
      <circle cx="80" cy="90" r="8" fill="#6de8aa" />
    </svg>
  );
}
export const DiceArtwork = (props) => <Artwork {...props} label="Dice" />;
export const CryptoArtwork = (props) => (
  <Artwork {...props} label="Crypto tokens" />
);
