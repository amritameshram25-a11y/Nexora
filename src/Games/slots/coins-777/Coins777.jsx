import SlotGame from "../shared/components/SlotGame.jsx";
import backdrop from "./assets/lounge.svg";
const config = {
  id: "777-coins",
  name: "777 Coins",
  kind: "coins",
  backdrop,
  assets: [backdrop],
  preview: [
    "bell",
    "seven",
    "ruby",
    "seven",
    "bar",
    "emerald",
    "sapphire",
    "bell",
    "seven",
  ].map((symbol) => ({ symbol })),
};
export default function Coins777() {
  return <SlotGame config={config} />;
}
