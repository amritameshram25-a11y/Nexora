import { Route, Routes } from "react-router-dom";
import AppLayout from "./AppLayout.jsx";
import HomePage from "../features/home/HomePage.jsx";
import CasinoLobby from "../features/casino/CasinoLobby.jsx";
import Sports from "../features/sports/components/Sports/Sports.jsx";
import NotFound from "./NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="casino" element={<CasinoLobby />} />
        <Route path="sports" element={<Sports />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
