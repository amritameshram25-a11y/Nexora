import SlotGame from "../shared/components/SlotGame.jsx";
import MummyGuardian from "./components/MummyGuardian.jsx";
import poses from "./assets/mummy-poses.webp";
import backdrop from "./assets/temple.svg";
const config = {
  id: "mummyland-treasures",
  name: "Mummyland Treasures",
  kind: "egypt",
  backdrop,
  assets: [backdrop, poses],
  preview: Array.from({ length: 49 }, (_, i) => ({
    symbol:
      i % 7 < 2 || i % 7 > 4
        ? "stone"
        : [
            "ruby",
            "eye",
            "sapphire",
            "emerald",
            "ankh",
            "amethyst",
            "vase",
            "wave",
          ][(i * 3 + Math.floor(i / 7)) % 8],
  })),
};
export default function Mummyland() {
  return <SlotGame config={config} Guardian={MummyGuardian} />;
}
