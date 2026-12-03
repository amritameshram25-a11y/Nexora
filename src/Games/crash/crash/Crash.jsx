import FlightGame from "../../shared/components/FlightGame.jsx";
import CrashStage from "./components/CrashStage.jsx";
import CrashBetPanel from "./components/CrashBetPanel.jsx";
import "./styles/crash.css";
export default function Crash() {
  return (
    <FlightGame
      gameId="crash"
      name="Crash"
      Stage={CrashStage}
      BetPanel={CrashBetPanel}
      className="crash-game"
    />
  );
}
