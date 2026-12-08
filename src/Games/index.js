import { lazy } from "react";
export { default as LuckyJet } from "./crash/lucky-jet/LuckyJet.jsx";
export { default as CoinFlip } from "./instant/coin-flip/CoinFlip.jsx";
export { default as DemoGamesLayout } from "./shared/DemoGamesLayout.jsx";

export { default as Limbo } from "./instant/limbo/Limbo.jsx";
export { default as Crash } from "./crash/crash/Crash.jsx";
export { default as LuckyRoad } from "./road/lucky-road/LuckyRoad.jsx";
export { default as Mines } from "./mines/mines/Mines.jsx";

export { default as Dice } from "./instant/dice/components/DiceGame.jsx";
export { default as InstantDouble } from "./instant/instant-double/InstantDouble.jsx";
export { default as CryptoMerge } from "./puzzle/crypto-merge/CryptoMerge.jsx";
export { default as Penalty } from "./penalty/PenaltyGame.jsx";
export { default as TowersClimb } from "./mines/towers-climb/TowersClimb.jsx";

export { default as Aviator } from "./crash/aviator/Aviator.jsx";
export { default as SpeedCash } from "./crash/speed-cash/SpeedCash.jsx";
export { default as CryptoMines } from "./mines/crypto-mines/CryptoMines.jsx";
export { default as MinesClassic } from "./mines/mines-classic/MinesClassic.jsx";

export const Mummyland = lazy(() => import("./slots/mummyland/Mummyland.jsx"));
export const Coins777 = lazy(() => import("./slots/coins-777/Coins777.jsx"));

export const SweetBonanza = lazy(
  () => import("./slots/sweet-bonanza/SweetBonanza.jsx"),
);
export const MoneyComing = lazy(
  () => import("./slots/money-coming/MoneyComing.jsx"),
);
