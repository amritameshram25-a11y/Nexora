import FlightGame from "../../shared/components/FlightGame.jsx";
import AviatorStage from "./components/AviatorStage.jsx";
import "./styles/aviator.css";
export default function Aviator() {
  return (
    <FlightGame
      gameId="aviator"
      name="Aviator"
      Stage={AviatorStage}
      className="aviator-flight"
    />
  );
}
