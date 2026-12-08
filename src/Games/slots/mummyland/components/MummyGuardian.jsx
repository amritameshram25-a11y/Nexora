import poses from "../assets/mummy-poses.webp";
export default function MummyGuardian() {
  return (
    <div
      className="slot-guardian mummy-sprite"
      style={{ backgroundImage: `url("${poses}")` }}
      aria-hidden="true"
    />
  );
}
