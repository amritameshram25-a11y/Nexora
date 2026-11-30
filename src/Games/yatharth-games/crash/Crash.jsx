import LuckyJet from "../lucky-jet/LuckyJet.jsx";
import CrashStage from "./components/CrashStage.jsx";
import "./styles/crash.css";
export default function Crash() {
  return <LuckyJet variant="crash" Stage={CrashStage} />;
}
