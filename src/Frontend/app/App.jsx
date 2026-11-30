import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import CasinoLobby from "../features/casino/CasinoLobby.jsx";
import Sports from "../features/sports/components/Sports/Sports.jsx";
import {
  DemoGamesLayout,
  LuckyJet,
  CoinFlip,
  Limbo,
  Crash,
  LuckyRoad,
  Mines,
} from "../../Games/yatharth-games/index.js";
import NotFound from "./NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="casino" element={<CasinoLobby />} />
        <Route path="sports" element={<Sports />} />
        <Route path="games" element={<DemoGamesLayout />}>
          <Route index element={<Navigate to="lucky-jet" replace />} />
          <Route path="lucky-jet" element={<LuckyJet />} />
          <Route path="coin-flip" element={<CoinFlip />} />
          <Route path="limbo" element={<Limbo />} />
          <Route path="crash" element={<Crash />} />
          <Route path="lucky-road" element={<LuckyRoad />} />
          <Route path="mines" element={<Mines />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
