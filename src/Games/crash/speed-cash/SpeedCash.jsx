import ReferenceGameShell from "../../shared/components/game-shell/ReferenceGameShell.jsx";
import { useSpeedCash } from "./hooks/useSpeedCash.js";
import SpeedCashStage from "./components/SpeedCashStage.jsx";
import SpeedCashBetPanels from "./components/SpeedCashBetPanels.jsx";
import "./styles/speed-cash.css";
export default function SpeedCash() {
  const game = useSpeedCash();
  return (
    <ReferenceGameShell
      name="Speed & Cash"
      gameId="speed-cash"
      stage={<SpeedCashStage game={game} />}
      controls={<SpeedCashBetPanels game={game} />}
      history={game.history}
      rounds={game.rounds}
      activeBets={game.activeBets}
      flight
    />
  );
}
