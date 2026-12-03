import FlightGame from "../../shared/components/FlightGame.jsx";
import JetStage from "./components/JetStage.jsx";
import LuckyJetBetPanel from "./components/LuckyJetBetPanel.jsx";
import "./styles/lucky-jet.css";
export default function LuckyJet() {
  return (
    <FlightGame
      gameId="lucky-jet"
      name="Lucky Jet"
      Stage={JetStage}
      BetPanel={LuckyJetBetPanel}
      className="jet-game"
    />
  );
}
