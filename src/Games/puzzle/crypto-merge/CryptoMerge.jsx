import { useEffect, useState } from "react";
import CryptoMergeControls from "./components/CryptoMergeControls.jsx";
import MergeBoard from "./components/MergeBoard.jsx";
import StepHistory from "./components/StepHistory.jsx";
import useCryptoMerge from "./hooks/useCryptoMerge.js";
import "./styles/crypto-merge.css";

function CryptoMerge({ onBack }) {
  const [mode, setMode] = useState("manual");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [message, setMessage] = useState("");
  const {
    board,
    score,
    roundPoints,
    multiplier,
    moves,
    risk,
    over,
    endedReason,
    history,
    nextStep,
    collect,
    restart,
    setRisk,
    setRoundPoints,
  } = useCryptoMerge();
  const potentialPoints = Math.round(roundPoints * multiplier * 100) / 100;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (mode !== "auto" || over || moves >= 9) return undefined;

    const timerId = window.setTimeout(nextStep, 850);
    return () => window.clearTimeout(timerId);
  }, [mode, moves, nextStep, over]);

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else {
        setMessage("Fullscreen mode is not supported in this browser.");
      }
    } catch {
      setMessage("Could not change fullscreen mode.");
    }
  }

  async function shareDemo() {
    if (!navigator.share) {
      setMessage("Sharing is not supported in this browser.");
      return;
    }

    try {
      await navigator.share({
        title: "Crypto Merge demo",
        text: "Try the Nexora Crypto Merge demo.",
        url: window.location.href,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Could not share the demo.");
      }
    }
  }

  return (
    <main className="crypto-merge">
      <header className="crypto-merge__header">
        <button className="crypto-merge__back" type="button" onClick={onBack}>
          <span aria-hidden="true">‹</span> Back
        </button>
        <span className="crypto-merge__demo" aria-label="Demo mode enabled">
          Demo mode{" "}
          <span className="crypto-merge__demo-switch" aria-hidden="true" />
        </span>
        <div className="crypto-merge__tools">
          <button
            type="button"
            onClick={shareDemo}
            aria-label="Share demo"
            title="Share demo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7h14v-7" />
            </svg>
          </button>
          <button
            type="button"
            className={isFullscreen ? "is-active" : ""}
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode"
            }
            title={
              isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode"
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 8l-5-5m13 5 5-5M3 21l5-5m13 5-5-5" />
            </svg>
          </button>
        </div>
      </header>

      <div className="crypto-merge__workspace">
        <CryptoMergeControls
          score={score}
          roundPoints={roundPoints}
          risk={risk}
          mode={mode}
          onPointsChange={setRoundPoints}
          onRiskChange={setRisk}
          onModeChange={setMode}
          onNextStep={nextStep}
          onCollect={collect}
          onNewRound={restart}
          canCollect={moves > 0 && !over}
          roundOver={over}
          endedReason={endedReason}
          potentialPoints={potentialPoints}
        />

        <section
          className="crypto-merge__stage"
          aria-label="Crypto Merge demo board"
        >
          <div className="crypto-merge__stage-heading">
            <div>
              <span>RISK</span>
              <strong>{risk.toUpperCase()}</strong>
            </div>
            <h1 className={over ? "is-idle" : ""}>
              {over ? "Place your bet" : `x${multiplier.toFixed(2)}`}
            </h1>
            <div>
              <span>STEP</span>
              <strong>{moves}</strong>
            </div>
          </div>
          <StepHistory history={history} moves={moves} roundOver={over} />
          <MergeBoard board={board} moves={moves} over={over} />
          <p className="crypto-merge__status" role="status" aria-live="polite">
            {endedReason === "hazard"
              ? "A hazard ended the round. Start a new demo round to try again."
              : endedReason === "collected"
                ? `You collected ${potentialPoints.toFixed(2)} demo points.`
                : endedReason === "complete"
                  ? "All nine tiles revealed. Start a new round to play again."
                  : moves > 0
                    ? "Safe tile revealed. Continue to increase the multiplier, or collect demo points."
                    : "Choose a risk level, then reveal a tile to begin."}
          </p>
          {message && (
            <p className="crypto-merge__message" role="status">
              {message}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default CryptoMerge;
