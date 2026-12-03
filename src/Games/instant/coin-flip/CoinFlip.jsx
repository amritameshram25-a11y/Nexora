import { useState } from "react";
import { useDemoWallet } from "../../shared/DemoWalletContext.js";
import CoinFlipBetPanel from "./components/CoinFlipBetPanel.jsx";
import ReferenceGameShell from "../../shared/components/game-shell/ReferenceGameShell.jsx";
import { useCoinFlip } from "./hooks/useCoinFlip.js";
import CoinStage from "./components/CoinStage.jsx";
import "./styles/coin-flip.css";

export default function CoinFlip() {
  const [stake, setStake] = useState("100");
  const [choice, setChoice] = useState("heads");
  const { balance } = useDemoWallet();
  const { round, history, error, flip } = useCoinFlip();
  const busy = round.phase === "flipping";
  return (
    <ReferenceGameShell
      name="Coin Flip"
      gameId="coin-flip"
      stage={<CoinStage round={round} />}
      controls={
        <CoinFlipBetPanel
          {...{
            stake,
            setStake,
            choice,
            setChoice,
            balance,
            round,
            error,
            flip,
            busy,
          }}
        />
      }
      history={history}
    />
  );
}
