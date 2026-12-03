import { useEffect, useState } from "react";
import TowerGrid from "./components/TowerGrid.jsx";
import GameHistory from "./components/GameHistory.jsx";
import DifficultySelect from "./components/DifficultySelect.jsx";
import TowersClimbIntro from "./components/TowersClimbIntro.jsx";
import TowersClimbFooter from "./components/TowersClimbFooter.jsx";
import useTowersClimb from "./hooks/useTowersClimb.js";
import "./styles/towers-climb.css";
import "./styles/towers-climb-board.css";

function formatCurrency(amount) {
  return `$ ${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function TowersClimb({ onBack }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameMode, setGameMode] = useState("manual");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [message, setMessage] = useState("");
  const {
    balance,
    bet,
    difficulty,
    roundDifficulty,
    roundActive,
    mineRows,
    safeRows,
    hitTile,
    outcome,
    history,
    multiplierSteps,
    potentialPayout,
    roundTileCount,
    canStart,
    setBet,
    setDifficulty,
    startRound,
    selectTile,
    cashout,
  } = useTowersClimb();
  const formattedBet = Number.isFinite(bet) ? bet : 0;
  const boardDifficulty = roundActive || outcome ? roundDifficulty : difficulty;

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  useEffect(() => {
    if (gameMode !== "auto" || !roundActive) return undefined;

    const timerId = window.setTimeout(() => {
      selectTile(safeRows.length, Math.floor(Math.random() * roundTileCount));
    }, 700);
    return () => window.clearTimeout(timerId);
  }, [gameMode, roundActive, roundTileCount, safeRows.length, selectTile]);

  if (!isPlaying) {
    return (
      <TowersClimbIntro onBack={onBack} onPlayDemo={() => setIsPlaying(true)} />
    );
  }

  function changeBet(nextBet) {
    setBet(Math.round(Math.min(balance, Math.max(0, nextBet)) * 100) / 100);
  }

  async function shareDemo() {
    if (!navigator.share) {
      setMessage("Sharing is not supported in this browser.");
      return;
    }

    try {
      await navigator.share({
        title: "Towers Climb demo",
        text: "Try the Nexora Towers Climb demo.",
        url: window.location.href,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Could not share the demo.");
      }
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setMessage("Could not change fullscreen mode.");
    }
  }

  return (
    <main className="tower-play">
      <header className="towers-intro__header tower-play__header">
        <button
          className="towers-intro__back"
          type="button"
          onClick={() => setIsPlaying(false)}
        >
          <span aria-hidden="true">‹</span> Back
        </button>
        <span
          className="towers-intro__demo-toggle"
          aria-label="Demo mode enabled"
        >
          Demo mode
          <span className="is-on" aria-hidden="true" />
        </span>
        <div className="towers-intro__tools">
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
            className={isBookmarked ? "is-active" : ""}
            onClick={() => setIsBookmarked((saved) => !saved)}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark game"}
            aria-pressed={isBookmarked}
            title={isBookmarked ? "Remove bookmark" : "Bookmark game"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4Z" />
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

      <div className="tower-play__layout">
        <aside
          className="tower-play__controls"
          id="tower-controls"
          aria-label="Towers Climb betting controls"
        >
          <div className="tower-play__balance">
            <span>
              <span aria-hidden="true">▣</span> Balance
            </span>
            <strong>
              <span aria-hidden="true">$</span>{" "}
              {balance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>

          <div className="tower-play__mode" role="group" aria-label="Game mode">
            {["manual", "auto"].map((mode) => (
              <button
                type="button"
                className={gameMode === mode ? "is-active" : ""}
                aria-pressed={gameMode === mode}
                key={mode}
                onClick={() => setGameMode(mode)}
              >
                {mode === "manual" ? "Manual mode" : "Auto"}
              </button>
            ))}
          </div>

          <div className="tower-play__field">
            <label htmlFor="tower-bet">Bet amount</label>
            <div className="tower-play__bet">
              <span aria-hidden="true">$</span>
              <input
                id="tower-bet"
                type="number"
                min="0.1"
                max={balance}
                step="0.01"
                value={formattedBet || ""}
                disabled={roundActive}
                onChange={(event) => {
                  const nextBet =
                    event.target.value === "" ? 0 : Number(event.target.value);
                  if (Number.isFinite(nextBet)) setBet(nextBet);
                }}
              />
              <div className="tower-play__bet-actions">
                <button
                  type="button"
                  disabled={roundActive}
                  onClick={() => changeBet(formattedBet / 2)}
                >
                  1/2
                </button>
                <button
                  type="button"
                  disabled={roundActive}
                  onClick={() => changeBet(formattedBet * 2)}
                >
                  X2
                </button>
                <button
                  type="button"
                  disabled={roundActive}
                  onClick={() => changeBet(balance)}
                >
                  MAX
                </button>
              </div>
            </div>
          </div>

          <DifficultySelect
            difficulty={difficulty}
            disabled={roundActive}
            onChange={setDifficulty}
          />

          {roundActive ? (
            <div className="tower-play__round-actions">
              <button
                className="tower-play__random-button"
                type="button"
                disabled={gameMode === "auto"}
                onClick={() =>
                  selectTile(
                    safeRows.length,
                    Math.floor(Math.random() * roundTileCount),
                  )
                }
              >
                Random selection
              </button>
              <button
                className="tower-play__bet-button"
                type="button"
                disabled={safeRows.length === 0 || gameMode === "auto"}
                onClick={cashout}
              >
                Cashout
                {safeRows.length > 0 && (
                  <span className="tower-play__cashout-payout">
                    <span aria-hidden="true">$</span>
                    {potentialPayout.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                )}
              </button>
            </div>
          ) : (
            <button
              className="tower-play__bet-button"
              type="button"
              disabled={!canStart}
              onClick={startRound}
            >
              Bet
            </button>
          )}

          {message && (
            <p className="tower-play__message" role="status">
              {message}
            </p>
          )}
          {outcome && outcome !== "lost" && !roundActive && (
            <p
              className={`tower-play__result${outcome === "lost" ? " is-loss" : ""}`}
              role="status"
            >
              {outcome === "cashed-out"
                ? `Cashed out ${formatCurrency(potentialPayout)}.`
                : `Summit reached. ${formatCurrency(potentialPayout)} added.`}
            </p>
          )}
          {!roundActive && !canStart && !outcome && (
            <p className="tower-play__validation" role="status">
              Bet must be at least $0.10 and within your demo balance.
            </p>
          )}

          <div className="tower-play__controls-footer">
            <strong>DEMO</strong>
            <span>Virtual balance · no real money</span>
          </div>
        </aside>

        <section
          className="tower-play__board-shell"
          id="tower-board"
          aria-label="Towers Climb game board"
        >
          <div className="tower-play__board-info" id="tower-multipliers">
            <div>
              <span>Difficulty</span>
              <strong>
                {boardDifficulty[0].toUpperCase() + boardDifficulty.slice(1)}
              </strong>
            </div>
            {outcome === "lost" ? (
              <strong className="tower-play__burn">BURN</strong>
            ) : (
              <div
                className="tower-play__multipliers"
                role="group"
                aria-label="Multiplier steps"
              >
                {multiplierSteps.map((stepMultiplier, index) => {
                  const isCurrent =
                    safeRows.length > 0 && index === safeRows.length - 1;
                  const isNext = roundActive && index === safeRows.length;
                  const className = [
                    "tower-play__multiplier",
                    isCurrent ? "is-current" : "",
                    isNext ? "is-next" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <span
                      className={className}
                      key={index}
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      x{stepMultiplier.toFixed(2)}
                    </span>
                  );
                })}
              </div>
            )}
            <div className="tower-play__step">
              <span>Step</span>
              <strong>
                {roundActive || outcome === "lost"
                  ? safeRows.length + 1
                  : outcome
                    ? safeRows.length
                    : "–"}
              </strong>
            </div>
          </div>

          <TowerGrid
            roundActive={roundActive}
            safeRows={safeRows}
            mineRows={mineRows}
            outcome={outcome}
            hitTile={hitTile}
            tileCount={roundTileCount}
            onSelectTile={selectTile}
          />

          <p className="tower-play__status" role="status">
            {roundActive
              ? safeRows.length === 0
                ? "Select one tile on the first row to start climbing."
                : "Choose the next tile or cash out your demo balance."
              : outcome === "lost"
                ? "Mine hit. Safe tile locations are revealed; your demo bet was lost."
                : "Choose your bet and difficulty, then place your bet to begin."}
          </p>
        </section>
      </div>
      <GameHistory history={history} />
      <TowersClimbFooter onBack={onBack} />
    </main>
  );
}

export default TowersClimb;
