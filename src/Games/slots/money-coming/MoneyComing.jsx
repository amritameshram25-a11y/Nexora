import SlotGame from "../shared/components/SlotGame.jsx";
import AtlasSymbol from "../shared/components/AtlasSymbol.jsx";
import { moneyPlan, MONEY_PAY } from "./engine/money-engine.js";
import backdrop from "./assets/vault.svg";
import atlas from "../shared/assets/symbols.webp";
const config = {
  id: "money-coming-2",
  name: "Money Coming 2",
  kind: "money",
  tagline: "OPEN THE VAULT · COLLECT THE GOLD",
  columns: 5,
  rows: 3,
  plan: moneyPlan,
  renderSymbol: AtlasSymbol,
  backdrop,
  assets: [backdrop, atlas],
  emblem: "ingot",
  bonusLabel: "VAULT BONUS",
  bonusText: "five vault free spins with doubled line and coin wins",
  paytable: MONEY_PAY,
  payLabel: "per 3-symbol line",
  rules: [
    "Ten fixed paylines across a 5×3 grid. Match at least 3 symbols from the left. The 7 substitutes for regular symbols only.",
    "Four matching symbols pay twice the displayed award; five pay five times the award. All-seven lines use the Seven pay.",
    "Three or more gold coins anywhere collect their printed values. Three VAULT symbols trigger five free spins with 2× line and coin awards. No retriggers.",
    "Bonus demo costs 50× base bet. This original local demo has its own rules and artwork; it is not the provider game.",
  ],
  preview: Array.from({ length: 15 }, (_, i) => ({
    symbol: ["banknote", "ingot", "coin", "clover", "diamond", "seven"][
      (i * 2 + Math.floor(i / 3)) % 6
    ],
    ...((i * 2 + Math.floor(i / 3)) % 6 === 2 ? { value: 3 } : {}),
  })),
};
export default function MoneyComing() {
  return <SlotGame config={config} />;
}
