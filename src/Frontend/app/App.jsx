import TokenPage from "../features/token/TokenPage.jsx";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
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
  Dice,
  InstantDouble,
  CryptoMerge,
  Penalty,
  TowersClimb,
  Aviator,
  SpeedCash,
  CryptoMines,
  MinesClassic,
  Mummyland,
  Coins777,
} from "../../Games/index.js";
import NotFound from "./NotFound.jsx";
import "../../Games/shared/styles/game-theme.css";

function GamePage({ Component }) {
  const navigate = useNavigate();
  return <Component onBack={() => navigate("/casino")} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="casino" element={<CasinoLobby />} />
        <Route path="sports" element={<Sports />} />
        <Route path="about-token" element={<TokenPage />} />
        <Route
          path="wallet"
          element={<Navigate to="/about-token#token-wallet" replace />}
        />
        <Route path="games" element={<DemoGamesLayout />}>
          <Route index element={<Navigate to="lucky-jet" replace />} />
          <Route path="lucky-jet" element={<LuckyJet />} />
          <Route path="coin-flip" element={<CoinFlip />} />
          <Route path="limbo" element={<Limbo />} />
          <Route path="crash" element={<Crash />} />
          <Route path="lucky-road" element={<LuckyRoad />} />
          <Route path="mines" element={<Mines />} />
          <Route path="mummyland-treasures" element={<Mummyland />} />
          <Route path="777-coins" element={<Coins777 />} />
          <Route path="aviator" element={<Aviator />} />
          <Route path="speed-cash" element={<SpeedCash />} />
          <Route path="crypto-mines" element={<CryptoMines />} />
          <Route path="mines-classic" element={<MinesClassic />} />
          <Route path="dice" element={<GamePage Component={Dice} />} />
          <Route
            path="instant-double"
            element={<GamePage Component={InstantDouble} />}
          />
          <Route
            path="crypto-merge"
            element={<GamePage Component={CryptoMerge} />}
          />
          <Route path="penalty" element={<GamePage Component={Penalty} />} />
          <Route
            path="towers-climb"
            element={<GamePage Component={TowersClimb} />}
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
