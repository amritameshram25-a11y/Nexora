import SlotGame from "../shared/components/SlotGame.jsx";
import AtlasSymbol from "../shared/components/AtlasSymbol.jsx";
import { candyPlan, CANDY_PAY } from "./engine/candy-engine.js";
import backdrop from "./assets/candy-valley.webp";
import atlas from "../shared/assets/symbols.webp";
const config = {
  id: "sweet-bonanza-2500",
  name: "Sweet Bonanza 2500",
  kind: "candy",
  tagline: "SUGAR TUMBLES · SWEET MULTIPLIERS",
  columns: 6,
  rows: 5,
  plan: candyPlan,
  renderSymbol: AtlasSymbol,
  backdrop,
  assets: [backdrop, atlas],
  emblem: "lollipop",
  bonusLabel: "SWEET BONUS",
  bonusText: "five free spins with random 2–10× win boosts",
  paytable: CANDY_PAY,
  payLabel: "for 8–9 symbols",
  rules: [
    "Match at least 8 identical regular symbols anywhere on the 6×5 board. Position and paylines do not matter.",
    "For 10–11 symbols the displayed award doubles; 12+ pays five times the displayed award. Winning symbols tumble out and the remaining symbols fall. A spin has at most five evaluated boards.",
    "Four lollipops trigger five free spins. Every free-spin board receives an independent boost of 2, 3, 5 or 10 applied to that board’s win. No retriggers.",
    "Bonus demo costs 50× base bet. These are custom demo rules, not the reference provider’s mathematics.",
  ],
  preview: Array.from({ length: 30 }, (_, i) => ({
    symbol: [...Object.keys(CANDY_PAY), "lollipop"][
      (i * 7 + Math.floor(i / 5) * 3) % 8
    ],
  })),
};
export default function SweetBonanza() {
  return <SlotGame config={config} />;
}
